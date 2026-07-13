import nodemailer from "nodemailer";

let cachedTransporter = null;

function isEmailConfigured() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.CONTACT_EMAIL_TO
  );
}

function getTransporter() {
  if (cachedTransporter) return cachedTransporter;
  cachedTransporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
  return cachedTransporter;
}

/**
 * Sends a notification email for a new contact form submission.
 * Silently skips sending (and just logs) if SMTP env vars aren't set,
 * so the contact form still works end-to-end in local dev with zero config.
 */
export async function sendContactNotification({ name, email, message, budget }) {
  if (!isEmailConfigured()) {
    console.log(
      "[mailer] SMTP not configured — skipping email send. Submission was still saved to data/submissions.json."
    );
    return { sent: false, reason: "not-configured" };
  }

  try {
    const transporter = getTransporter();
    await transporter.sendMail({
      from: `"Portfolio Contact Form" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_EMAIL_TO,
      replyTo: email,
      subject: `New message from ${name}`,
      text: `From: ${name} <${email}>\nBudget: ${budget || "not specified"}\n\n${message}`,
      html: `
        <p><strong>From:</strong> ${name} &lt;${email}&gt;</p>
        <p><strong>Budget:</strong> ${budget || "not specified"}</p>
        <p>${message.replace(/\n/g, "<br/>")}</p>
      `,
    });
    return { sent: true };
  } catch (err) {
    console.error("[mailer] Failed to send email:", err.message);
    return { sent: false, reason: "send-error" };
  }
}
