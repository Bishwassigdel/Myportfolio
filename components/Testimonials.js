"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import RevealOnScroll from "./RevealOnScroll";

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/testimonials")
      .then((res) => res.json())
      .then((data) => {
        if (data.ok) setTestimonials(data.testimonials);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (testimonials.length < 2) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(id);
  }, [testimonials.length]);

  function next() {
    setIndex((i) => (i + 1) % testimonials.length);
  }
  function prev() {
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  }

  if (loading || testimonials.length === 0) return null;

  const current = testimonials[index];

  return (
    <section id="testimonials" className="relative z-[2]">
      <div className="max-w-[800px] mx-auto px-6 md:px-[60px] py-24 text-center">
        <RevealOnScroll>
          <div className="section-label" style={{ justifyContent: "center" }}>
            kind words
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={0.1}>
          <h2 className="section-title mb-14">
            What <span className="gradient-text">clients</span> say
          </h2>
        </RevealOnScroll>

        <RevealOnScroll delay={0.15}>
          <div className="card-surface rounded-3xl px-8 md:px-16 py-12 relative overflow-hidden min-h-[280px] flex items-center">
            <Quote
              className="absolute top-6 left-6 opacity-10"
              size={64}
              style={{ color: "var(--accent)" }}
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
                className="relative z-[1] w-full"
              >
                <div className="flex justify-center gap-1 mb-5">
                  {Array.from({ length: current.rating || 5 }).map((_, i) => (
                    <Star key={i} size={16} fill="var(--accent3)" stroke="var(--accent3)" />
                  ))}
                </div>
                <p className="text-lg md:text-xl text-[#cbd5e1] leading-relaxed mb-6">
                  &ldquo;{current.quote}&rdquo;
                </p>
                <div className="font-semibold">{current.name}</div>
                <div className="text-sm text-[var(--muted)]">{current.role}</div>
              </motion.div>
            </AnimatePresence>
          </div>
        </RevealOnScroll>

        {testimonials.length > 1 && (
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              data-cursor-hover
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--text)] hover:border-white/20 transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className="w-2 h-2 rounded-full transition-all"
                  style={{
                    background: i === index ? "var(--accent2)" : "var(--border)",
                    width: i === index ? 24 : 8,
                  }}
                />
              ))}
            </div>
            <button
              onClick={next}
              data-cursor-hover
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--text)] hover:border-white/20 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
