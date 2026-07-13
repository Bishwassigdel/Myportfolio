# Bishwas Sigdel — Portfolio (Next.js, advanced build)

A full rebuild of the original single-file HTML portfolio as a real Next.js 14
(App Router) application: React components, Framer Motion animations, a
working contact form backed by an API route, a tiny file-based database, and
a blog with real pages.

The visual design — colors, fonts, particle background, custom cursor, glow
orbs — is intentionally kept identical to the original. Everything else
(architecture, interactivity, content) is new.

## What's new vs. the original single HTML file

- **Real Next.js app** — components, routing, API routes, instead of one
  giant HTML file.
- **Working contact form** — validated with Zod, rate-limited, protected by
  a honeypot field, persisted to a JSON "database," and optionally emailed
  to you via SMTP.
- **Testimonials section** — pulled from `GET /api/testimonials`, with an
  auto-rotating, swipeable carousel. `POST /api/testimonials` lets you (or a
  future admin form) add new ones.
- **Blog** — `/blog` index and `/blog/[slug]` post pages, generated from
  `data/blog.json`. Comes seeded with 3 real-feeling posts.
- **More animation** — scroll-triggered reveals, magnetic buttons, 3D tilt
  on skill cards, animated counters, a project filter with exit/enter
  transitions.
- **Project filtering** — filter the projects grid by category.
- **Accessibility/quality floor** — visible keyboard focus, `prefers-reduced-motion`
  respected (cursor/particles disable themselves), mobile nav.

## Getting started

```bash
npm install
cp .env.example .env.local   # optional — see below
npm run dev
```

Open http://localhost:3000.

The contact form and testimonials work immediately with **zero
configuration** — submissions are saved to `data/submissions.json` and
testimonials are read from `data/testimonials.json`. Email sending is the
only optional piece.

## Environment variables (`.env.local`)

All optional. Without them, the form still works, it just won't send you an
email notification (the submission is still saved to disk).

| Variable            | Purpose                                      |
| -------------------- | --------------------------------------------- |
| `SMTP_HOST`          | SMTP server, e.g. `smtp.gmail.com`            |
| `SMTP_PORT`          | Usually `587` (or `465` for SSL)              |
| `SMTP_USER`          | SMTP username / email                         |
| `SMTP_PASS`          | SMTP password or app password                 |
| `CONTACT_EMAIL_TO`   | Where contact form notifications get sent     |
| `ADMIN_TOKEN`        | Reserved for a future admin-gated route       |

**Gmail users:** you need an [App Password](https://support.google.com/accounts/answer/185833),
not your regular password (requires 2FA enabled on the account).

**Prefer a transactional email API instead of SMTP?** Swap the body of
`lib/mailer.js` for [Resend](https://resend.com) or
[SendGrid](https://sendgrid.com) — both have a 5-line Node SDK call where
`nodemailer.sendMail(...)` currently is.

## The "database"

`lib/db.js` stores everything as JSON files under `/data`:

- `data/submissions.json` — contact form entries
- `data/testimonials.json` — testimonials shown in the carousel
- `data/blog.json` — blog posts

This is intentional: it means the whole project runs with **zero external
services** — no database to provision, no connection string to leak. It's a
genuinely fine choice for a low-traffic personal site.

### Swapping in a real database

Every function in `lib/db.js` (`getSubmissions`, `addSubmission`,
`getTestimonials`, `addTestimonial`, `getBlogPosts`, `getBlogPost`) is a
small, self-contained async-or-sync function. Re-implement the bodies
against whatever you want — nothing else in the app needs to change.

**MongoDB (Mongoose) example:**

```js
// lib/db.js
import mongoose from "mongoose";

await mongoose.connect(process.env.MONGODB_URI);

const Submission = mongoose.model(
  "Submission",
  new mongoose.Schema({ name: String, email: String, message: String, budget: String, ip: String }, { timestamps: true })
);

export async function addSubmission(entry) {
  return Submission.create(entry);
}

export async function getSubmissions() {
  return Submission.find().sort({ createdAt: -1 }).lean();
}
```

(Remember to `await` these calls at the two call sites in
`app/api/contact/route.js` if you switch to an async implementation.)

**Postgres (e.g. via `pg` or an ORM like Drizzle/Prisma)** works the same
way — same function signatures, different bodies.

## Project structure

```
app/
  layout.js              root layout — fonts, background orbs, nav/footer mount
  page.js                homepage — assembles all sections
  globals.css            design tokens (CSS variables) + base styles
  blog/
    page.js              blog index
    [slug]/page.js        individual post
  api/
    contact/route.js     POST — validates, rate-limits, stores, emails
    testimonials/route.js GET (list) / POST (submit new)
components/
  Hero, About, Skills, Projects, Experience, Testimonials, BlogPreview,
  Contact, Navbar, Footer, CustomCursor, Particles, RevealOnScroll
lib/
  db.js                  file-based data layer (swap for a real DB here)
  validate.js            Zod schema for the contact form
  mailer.js              nodemailer wrapper, no-ops if unconfigured
data/
  submissions.json, testimonials.json, blog.json
```

## Editing content

- **Projects / skills / experience**: edit the arrays at the top of
  `components/Projects.js`, `components/Skills.js`, `components/Experience.js`.
- **Testimonials**: edit `data/testimonials.json`, or POST to
  `/api/testimonials`.
- **Blog posts**: edit `data/blog.json`. Each post needs `slug`, `title`,
  `excerpt`, `date`, `tags`, `readMinutes`, and `content` (use `\n\n` for
  paragraph breaks).
- **Colors / fonts**: CSS variables in `app/globals.css` (`--accent`,
  `--accent2`, `--accent3`, etc.) and `tailwind.config.js`.

## Deploying

This is a standard Next.js app — deploys to [Vercel](https://vercel.com)
with zero config (`vercel deploy`), or anywhere that runs Node
(`npm run build && npm run start`).

One thing to know: the JSON-file "database" writes to the local filesystem.
That's fine on a traditional server or a single long-running container, but
**won't persist** on serverless platforms with ephemeral filesystems
(Vercel's default). If you deploy there and want submissions to survive
across deploys/invocations, swap `lib/db.js` for a real database as
described above — it's a small change.

## Notes

- `next.config.mjs` is intentionally minimal — add image domains, redirects,
  etc. there as needed.
- The rate limiter in `app/api/contact/route.js` is in-memory (resets on
  restart). Fine for a personal site; swap for Redis/Upstash if you expect
  meaningful traffic.
