"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Twitter, Send, CheckCircle2, AlertCircle } from "lucide-react";
import RevealOnScroll from "./RevealOnScroll";

const initialForm = { name: "", email: "", budget: "not-sure", message: "", company: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    setErrors({});

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!data.ok) {
        setErrors(data.errors || {});
        setStatus("error");
        return;
      }

      setStatus("success");
      setForm(initialForm);
    } catch {
      setErrors({ form: "Something went wrong. Please try again." });
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative z-[2] text-center">
      <div className="max-w-[1100px] mx-auto px-6 md:px-[60px] py-24 flex flex-col items-center">
        <RevealOnScroll className="w-full max-w-[700px]">
          <div className="card-surface rounded-3xl px-6 sm:px-12 md:px-20 py-14 relative overflow-hidden">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at top, rgba(124,58,237,0.1), transparent 60%)",
              }}
            />
            <div className="relative z-[1]">
              <div className="section-label" style={{ justifyContent: "center" }}>
                let&apos;s connect
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
                Let&apos;s{" "}
                <span className="gradient-text">work</span> together
              </h2>
              <p className="text-[var(--muted)] mb-10 leading-relaxed">
                Open to freelance projects, full-time roles, and collaborations.
                <br />
                Send a message below or email me directly.
              </p>

              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-3 py-8"
                >
                  <CheckCircle2 size={40} style={{ color: "var(--accent2)" }} />
                  <p className="font-semibold">Message sent — thanks for reaching out!</p>
                  <p className="text-sm text-[var(--muted)]">I&apos;ll get back to you soon.</p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-2 text-sm text-[var(--accent2)] hover:underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="text-left space-y-4">
                  {/* Honeypot — hidden from real users */}
                  <input
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={(e) => update("company", e.target.value)}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        type="text"
                        placeholder="Your name"
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm placeholder:text-[var(--muted)] focus:border-[var(--accent2)] outline-none transition-colors"
                      />
                      {errors.name && (
                        <p className="text-xs text-rose-400 mt-1.5">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <input
                        type="email"
                        placeholder="Your email"
                        value={form.email}
                        onChange={(e) => update("email", e.target.value)}
                        className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm placeholder:text-[var(--muted)] focus:border-[var(--accent2)] outline-none transition-colors"
                      />
                      {errors.email && (
                        <p className="text-xs text-rose-400 mt-1.5">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <select
                    value={form.budget}
                    onChange={(e) => update("budget", e.target.value)}
                    className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-[var(--text)] focus:border-[var(--accent2)] outline-none transition-colors"
                  >
                    <option value="not-sure">Project budget — not sure yet</option>
                    <option value="small">Under $1,000</option>
                    <option value="medium">$1,000 – $5,000</option>
                    <option value="large">$5,000+</option>
                  </select>

                  <div>
                    <textarea
                      placeholder="Tell me about your project..."
                      rows={5}
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm placeholder:text-[var(--muted)] focus:border-[var(--accent2)] outline-none transition-colors resize-none"
                    />
                    {errors.message && (
                      <p className="text-xs text-rose-400 mt-1.5">{errors.message}</p>
                    )}
                  </div>

                  {errors.form && (
                    <div className="flex items-center gap-2 text-sm text-rose-400">
                      <AlertCircle size={16} /> {errors.form}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    data-cursor-hover
                    className="w-full inline-flex items-center justify-center gap-2 text-white font-semibold text-sm rounded-xl py-3.5 transition-shadow shadow-[0_0_30px_rgba(124,58,237,0.3)] hover:shadow-[0_8px_40px_rgba(124,58,237,0.5)] disabled:opacity-60"
                    style={{ background: "linear-gradient(135deg, var(--accent), #5b21b6)" }}
                  >
                    {status === "loading" ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send size={16} /> Send Message
                      </>
                    )}
                  </button>
                </form>
              )}

              <a
                href="mailto:bishwashsigdel123@gmail.com"
                data-cursor-hover
                className="mt-8 inline-flex items-center gap-2.5 font-mono text-sm rounded-xl border px-6 py-3.5 transition-shadow hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]"
                style={{ color: "var(--accent2)", borderColor: "rgba(6,182,212,0.3)" }}
              >
                <Mail size={16} /> bishwashsigdel123@gmail.com
              </a>

              <div className="flex gap-3 justify-center mt-8">
                {[
                  { icon: Github, href: "https://github.com/bishwashsigdel123", label: "GitHub" },
                  { icon: Linkedin, href: "https://linkedin.com/in/bishwas", label: "LinkedIn" },
                  { icon: Twitter, href: "https://twitter.com/bishwas", label: "Twitter" },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    title={label}
                    data-cursor-hover
                    className="w-12 h-12 rounded-xl border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--text)] hover:border-[rgba(124,58,237,0.4)] hover:-translate-y-1 transition-all"
                  >
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
