"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import RevealOnScroll from "./RevealOnScroll";

function CountUp({ target, suffix = "+" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const step = target / 40;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      setCount(Math.floor(current));
      if (current >= target) clearInterval(timer);
    }, 40);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <div ref={ref} className="text-2xl font-extrabold gradient-text">
      {count}
      {suffix}
    </div>
  );
}

const stats = [
  { target: 15, label: "Projects Built" },
  { target: 2, label: "Years of Experience" },
  { target: 5, label: "Clients Served" },
];

export default function About() {
  return (
    <section id="about" className="relative z-[2]">
      <div className="max-w-[1100px] mx-auto px-6 md:px-[60px] py-24 grid md:grid-cols-2 gap-20 items-center">
        <div>
          <RevealOnScroll>
            <div className="section-label">about me</div>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h2 className="section-title mb-10">
              Crafting <span className="gradient-text">digital</span> experiences
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={0.2}>
            <p className="text-[#94a3b8] leading-[1.8] text-[1.05rem] mb-6">
              I&apos;m a <strong className="text-[var(--text)]">MERN Stack Developer</strong> passionate
              about building scalable, performant, and beautifully designed full-stack web
              applications. I love turning complex ideas into clean, working software.
            </p>
          </RevealOnScroll>
          <RevealOnScroll delay={0.3}>
            <p className="text-[#94a3b8] leading-[1.8] text-[1.05rem] mb-6">
              From designing <strong className="text-[var(--text)]">RESTful APIs</strong> and{" "}
              <strong className="text-[var(--text)]">real-time systems</strong> with Node.js, to
              crafting pixel-perfect UIs with React — I thrive at every layer of the stack.
            </p>
          </RevealOnScroll>

          <div className="grid grid-cols-3 gap-5 mt-10">
            {stats.map((s, i) => (
              <RevealOnScroll key={s.label} delay={0.1 * (i + 1)}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="card-surface rounded-2xl px-5 py-6 text-center transition-colors hover:border-[rgba(124,58,237,0.3)]"
                >
                  <CountUp target={s.target} />
                  <div className="text-xs text-[var(--muted)] mt-1 tracking-wide">{s.label}</div>
                </motion.div>
              </RevealOnScroll>
            ))}
          </div>
        </div>

        <RevealOnScroll className="hidden md:flex justify-center">
          <div className="relative w-80 h-80">
            <div
              className="absolute -inset-4 rounded-full animate-spin6"
              style={{
                background:
                  "conic-gradient(from 0deg, var(--accent), var(--accent2), var(--accent3), var(--accent))",
              }}
            />
            <div
              className="absolute inset-[3px] rounded-full"
              style={{ background: "var(--bg)" }}
            />

            {/* Your photo */}
            <div className="absolute inset-0 rounded-full overflow-hidden z-[1]">
              <img
                src="/bishwassigdel.jpeg"
                alt="Profile"
                className="w-full h-full object-cover"
                style={{ objectPosition: "center 20%" }}
              />
            </div>

            {[
              { text: "⚡ React Developer", className: "top-2 -right-10", delay: 0 },
              { text: "🛠️ Node.js Expert", className: "bottom-10 -left-12", delay: 1.5 },
              { text: "🗄️ MongoDB", className: "top-1/2 -right-14", delay: 3 },
            ].map((tag) => (
              <motion.div
                key={tag.text}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: tag.delay, ease: "easeInOut" }}
                className={`absolute rounded-xl border border-[var(--border)] px-3.5 py-2 text-xs font-mono whitespace-nowrap backdrop-blur-md z-[2] ${tag.className}`}
                style={{ background: "rgba(5,5,8,0.9)" }}
              >
                {tag.text}
              </motion.div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}