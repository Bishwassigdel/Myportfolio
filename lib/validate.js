import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name needs at least 2 characters")
    .max(100, "Name is too long"),
  email: z.string().trim().email("Enter a valid email address"),
  budget: z.enum(["small", "medium", "large", "not-sure"]).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Message needs at least 10 characters")
    .max(2000, "Message is too long"),
  // Honeypot field — real users never fill this in. Bots usually do.
  // Deliberately unrestricted here so a filled-in value doesn't trigger a
  // validation error (which would tip off a bot that it got caught).
  // The actual honeypot check happens silently in the route handler.
  company: z.string().optional().default(""),
});

export function formatZodError(error) {
  const out = {};
  for (const issue of error.issues) {
    const key = issue.path[0] ?? "form";
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
