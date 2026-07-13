"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import RevealOnScroll from "./RevealOnScroll";

const skills = [
  { icon: "⚛️", name: "React", level: "Advanced" },
  { icon: "🟩", name: "Node.js", level: "Advanced" },
  { icon: "🍃", name: "MongoDB", level: "Advanced" },
  { icon: "🚂", name: "Express.js", level: "Advanced" },
  { icon: "🔷", name: "TypeScript", level: "Intermediate" },
  { icon: "🔌", name: "Socket.io", level: "Intermediate" },
  { icon: "🔴", name: "Redis", level: "Intermediate" },
  { icon: "🐳", name: "Docker", level: "Intermediate" },
  { icon: "🔑", name: "JWT / Auth", level: "Advanced" },
  { icon: "🌐", name: "REST APIs", level: "Advanced" },
  { icon: "🎨", name: "Tailwind CSS", level: "Advanced" },
  { icon: "☁️", name: "AWS / Vercel", level: "Intermediate" },
];

function TiltCard({ skill, delay }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function onMove(e) {
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -12, y: px * 12 });
  }
  function onLeave() {
    setTilt({ x: 0, y: 0 });
  }

  return (
    <RevealOnScroll delay={delay}>
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        whileHover={{ y: -6, scale: 1.02 }}
        style={{ transformStyle: "preserve-3d" }}
        className="card-surface rounded-2xl px-4 py-6 text-center relative overflow-hidden hover:border-[rgba(124,58,237,0.4)] hover:shadow-[0_12px_40px_rgba(124,58,237,0.2)]"
        data-cursor-hover
      >
        <span className="text-[2.2rem] mb-3 block">{skill.icon}</span>
        <div className="text-sm font-semibold tracking-wide">{skill.name}</div>
        <div className="text-[0.65rem] text-[var(--muted)] mt-1 font-mono">{skill.level}</div>
      </motion.div>
    </RevealOnScroll>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative z-[2]"
      style={{
        background:
          "linear-gradient(180deg, transparent, rgba(124,58,237,0.03), transparent)",
      }}
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-[60px] py-24">
        <RevealOnScroll>
          <div className="section-label">tech stack</div>
        </RevealOnScroll>
        <RevealOnScroll delay={0.1}>
          <h2 className="section-title mb-14">
            My <span className="gradient-text">skills</span>
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-4">
          {skills.map((s, i) => (
            <TiltCard key={s.name} skill={s} delay={0.04 * (i % 6)} />
          ))}
        </div>
      </div>
    </section>
  );
}
