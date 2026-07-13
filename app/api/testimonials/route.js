import { NextResponse } from "next/server";
import { z } from "zod";
import { getTestimonials, addTestimonial } from "@/lib/db";

const testimonialSchema = z.object({
  name: z.string().trim().min(2).max(80),
  role: z.string().trim().min(2).max(120),
  quote: z.string().trim().min(10).max(500),
  rating: z.number().int().min(1).max(5).default(5),
});

export async function GET() {
  const testimonials = getTestimonials();
  return NextResponse.json({ ok: true, testimonials });
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid body" }, { status: 400 });
  }

  const result = testimonialSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { ok: false, error: result.error.issues[0]?.message || "Invalid data" },
      { status: 422 }
    );
  }

  // New testimonials are appended directly for this demo. In production,
  // you'd likely set `approved: false` here and require ADMIN_TOKEN-gated
  // approval before showing them on the live site.
  const record = addTestimonial(result.data);
  return NextResponse.json({ ok: true, testimonial: record });
}
