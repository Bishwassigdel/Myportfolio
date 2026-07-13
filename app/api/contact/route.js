import { NextResponse } from "next/server";
import { contactSchema, formatZodError } from "@/lib/validate";
import { addSubmission } from "@/lib/db";
import { sendContactNotification } from "@/lib/mailer";

// Very small in-memory rate limiter: 5 requests per IP per 10 minutes.
// Resets on server restart — fine for a portfolio site, swap for
// Redis/Upstash if you need it to survive across instances.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const entry = hits.get(ip) || { count: 0, start: now };
  if (now - entry.start > WINDOW_MS) {
    entry.count = 0;
    entry.start = now;
  }
  entry.count += 1;
  hits.set(ip, entry);
  return entry.count > MAX_REQUESTS;
}

export async function POST(request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, errors: { form: "Too many requests. Try again in a few minutes." } },
      { status: 429 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, errors: { form: "Invalid request body" } },
      { status: 400 }
    );
  }

  const result = contactSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { ok: false, errors: formatZodError(result.error) },
      { status: 422 }
    );
  }

  // Honeypot tripped — pretend success so bots don't learn anything,
  // but don't actually store or send anything.
  if (result.data.company) {
    return NextResponse.json({ ok: true });
  }

  const { name, email, message, budget } = result.data;

  const record = addSubmission({ name, email, message, budget, ip });
  const emailResult = await sendContactNotification({ name, email, message, budget });

  return NextResponse.json({
    ok: true,
    id: record.id,
    emailSent: emailResult.sent,
  });
}
