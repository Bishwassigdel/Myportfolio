import fs from "fs";
import path from "path";

// ─────────────────────────────────────────────────────────────────────────
// Lightweight file-based "database".
//
// This stores data as JSON files under /data so the project runs with zero
// external services. Swap this module out for a real database in
// production — the function signatures below are deliberately small so you
// can re-implement them against MongoDB, Postgres, etc. without touching
// any calling code. See README.md for a Mongoose drop-in example.
// ─────────────────────────────────────────────────────────────────────────

const DATA_DIR = path.join(process.cwd(), "data");

function readJSON(file) {
  const filePath = path.join(DATA_DIR, file);
  if (!fs.existsSync(filePath)) return [];
  const raw = fs.readFileSync(filePath, "utf-8");
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function writeJSON(file, data) {
  const filePath = path.join(DATA_DIR, file);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

// ── Contact submissions ────────────────────────────────────────────────
export function getSubmissions() {
  return readJSON("submissions.json");
}

export function addSubmission(entry) {
  const submissions = getSubmissions();
  const record = {
    id: `sub_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    ...entry,
  };
  submissions.unshift(record);
  writeJSON("submissions.json", submissions);
  return record;
}

// ── Testimonials ───────────────────────────────────────────────────────
export function getTestimonials() {
  return readJSON("testimonials.json");
}

export function addTestimonial(entry) {
  const testimonials = getTestimonials();
  const record = {
    id: `t_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    ...entry,
  };
  testimonials.push(record);
  writeJSON("testimonials.json", testimonials);
  return record;
}

// ── Blog ────────────────────────────────────────────────────────────────
export function getBlogPosts() {
  const posts = readJSON("blog.json");
  return posts.sort((a, b) => new Date(b.date) - new Date(a.date));
}

export function getBlogPost(slug) {
  return getBlogPosts().find((p) => p.slug === slug) || null;
}
