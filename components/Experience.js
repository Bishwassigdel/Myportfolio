"use client";

import { motion } from "framer-motion";
import RevealOnScroll from "./RevealOnScroll";

const experience = [
  {
    date: "2024 — Present",
    role: "Full Stack Developer",
    company: "Freelance / Remote",
    desc: "Building custom MERN stack applications for clients worldwide. Delivering scalable APIs, real-time features, and polished frontends.",
  },
  {
    date: "2023 — 2024",
    role: "Backend Developer Intern",
    company: "Tech Startup",
    desc: "Developed REST APIs with Express.js and MongoDB. Implemented authentication systems, database optimizations, and third-party integrations.",
  },
  {
    date: "2022 — 2023",
    role: "Frontend Developer",
    company: "Open Source Contributions",
    desc: "Built React components, improved accessibility, and contributed to open-source UI libraries. Started exploring full-stack development.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative z-[2]">
      <div className="max-w-[800px] mx-auto px-6 md:px-[60px] py-24">
        <RevealOnScroll>
          <div className="section-label">journey</div>
        </RevealOnScroll>
        <RevealOnScroll delay={0.1}>
          <h2 className="section-title mb-14">
            My <span className="gradient-text">experience</span>
          </h2>
        </RevealOnScroll>

        <div className="relative pl-8">
          <div
            className="absolute left-0 top-0 bottom-0 w-px"
            style={{ background: "linear-gradient(to bottom, var(--accent), transparent)" }}
          />
          {experience.map((item, i) => (
            <RevealOnScroll key={item.role} delay={0.1 * (i + 1)}>
              <div className="relative mb-12">
                <motion.div
                  animate={{ boxShadow: ["0 0 12px var(--glow)", "0 0 24px var(--glow)", "0 0 12px var(--glow)"] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -left-[38px] top-1 w-3 h-3 rounded-full"
                  style={{ background: "var(--accent)" }}
                />
                <div className="font-mono text-xs mb-2" style={{ color: "var(--accent2)" }}>
                  {item.date}
                </div>
                <div className="text-lg font-bold mb-1">{item.role}</div>
                <div className="text-[var(--muted)] text-sm mb-3">{item.company}</div>
                <p className="text-[#94a3b8] text-sm leading-[1.7]">{item.desc}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
