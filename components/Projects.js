"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import RevealOnScroll from "./RevealOnScroll";

const projects = [
  {
    num: "01",
    title: "ChatFlow",
    desc: "Real-time chat application with private rooms, file sharing, emoji reactions, and online presence indicators. Built with Socket.io for sub-100ms latency.",
    tags: ["React", "Node.js", "Socket.io", "MongoDB"],
    category: "Real-time",
    github: "https://github.com/bishwashsigdel123",
    demo: "#",
  },
  {
    num: "02",
    title: "ShopNest",
    desc: "Full-stack e-commerce platform with Stripe payments, admin dashboard, order tracking, product reviews, and inventory management system.",
    tags: ["React", "Express", "Stripe API", "MongoDB"],
    category: "E-commerce",
    github: "https://github.com/bishwashsigdel123",
    demo: "#",
  },
  {
    num: "03",
    title: "DevBoard",
    desc: "Developer task management with Kanban boards, sprint planning, team collaboration, GitHub integration, and burndown chart analytics.",
    tags: ["React", "Node.js", "MongoDB", "JWT"],
    category: "Productivity",
    github: "https://github.com/bishwashsigdel123",
    demo: "#",
  },
  {
    num: "04",
    title: "AuthKit",
    desc: "Production-ready authentication boilerplate with JWT refresh tokens, OAuth (Google, GitHub), 2FA, role-based access control, and audit logging.",
    tags: ["Node.js", "Passport.js", "Redis", "MongoDB"],
    category: "Infrastructure",
    github: "https://github.com/bishwashsigdel123",
    demo: "#",
  },
];

const categories = ["All", ...new Set(projects.map((p) => p.category))];

function ProjectCard({ project, delay }) {
  const ref = useRef(null);
  const [glow, setGlow] = useState({ x: 0, y: 0, active: false });

  function onMove(e) {
    const rect = ref.current.getBoundingClientRect();
    setGlow({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  }

  return (
    <RevealOnScroll delay={delay} y={30}>
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setGlow((g) => ({ ...g, active: false }))}
        whileHover={{ y: -8 }}
        className="card-surface rounded-[20px] p-8 relative overflow-hidden hover:border-[rgba(124,58,237,0.25)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
        style={{
          background: glow.active
            ? `radial-gradient(400px at ${glow.x}px ${glow.y}px, rgba(124,58,237,0.06), transparent 80%), rgba(255,255,255,0.04)`
            : undefined,
        }}
      >
        <span className="absolute top-0 left-0 right-0 h-[2px] origin-left scale-x-0 group-hover:scale-x-100 bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)]" />
        <div className="font-mono text-[0.7rem] mb-5 tracking-wide" style={{ color: "var(--accent)" }}>
          {project.num} / PROJECT
        </div>
        <h3 className="text-[1.3rem] font-bold mb-3 tracking-tight">{project.title}</h3>
        <p className="text-[#94a3b8] text-sm leading-[1.7] mb-6">{project.desc}</p>
        <div className="flex gap-2 flex-wrap mb-7">
          {project.tags.map((t) => (
            <span
              key={t}
              className="text-[0.7rem] px-3 py-1 rounded-full font-mono border"
              style={{
                background: "rgba(124,58,237,0.15)",
                color: "var(--accent)",
                borderColor: "rgba(124,58,237,0.2)",
              }}
            >
              {t}
            </span>
          ))}
        </div>
        <div className="flex gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            data-cursor-hover
            className="inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-[var(--muted)] hover:text-[var(--accent2)] transition-colors"
          >
            <Github size={14} /> GitHub
          </a>
          <a
            href={project.demo}
            data-cursor-hover
            className="inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-[var(--muted)] hover:text-[var(--accent2)] transition-colors"
          >
            <ExternalLink size={14} /> Live Demo
          </a>
        </div>
      </motion.div>
    </RevealOnScroll>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative z-[2]">
      <div className="max-w-[1100px] mx-auto px-6 md:px-[60px] py-24">
        <RevealOnScroll>
          <div className="section-label">portfolio</div>
        </RevealOnScroll>
        <RevealOnScroll delay={0.1}>
          <h2 className="section-title mb-8">
            Featured <span className="gradient-text">projects</span>
          </h2>
        </RevealOnScroll>

        <RevealOnScroll delay={0.15} className="flex gap-2 flex-wrap mb-10">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              data-cursor-hover
              className={`text-xs font-mono px-4 py-2 rounded-full border transition-colors ${
                filter === c
                  ? "border-[var(--accent)] text-white"
                  : "border-[var(--border)] text-[var(--muted)] hover:text-[var(--text)]"
              }`}
              style={filter === c ? { background: "rgba(124,58,237,0.25)" } : undefined}
            >
              {c}
            </button>
          ))}
        </RevealOnScroll>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(340px,1fr))] gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <ProjectCard key={p.title} project={p} delay={0.05 * i} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
