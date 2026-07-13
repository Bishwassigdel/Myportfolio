"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FileText, Mail } from "lucide-react";

const phrases = [
  "full-stack web apps.",
  "scalable REST APIs.",
  "real-time systems.",
  "beautiful UIs.",
  "MERN solutions.",
];

function useTypedText() {
  const [text, setText] = useState("");
  useEffect(() => {
    let pi = 0,
      ci = 0,
      deleting = false,
      timeout;

    function tick() {
      const phrase = phrases[pi];
      if (!deleting) {
        ci++;
        setText(phrase.slice(0, ci));
        if (ci === phrase.length) {
          deleting = true;
          timeout = setTimeout(tick, 1800);
          return;
        }
      } else {
        ci--;
        setText(phrase.slice(0, ci));
        if (ci === 0) {
          deleting = false;
          pi = (pi + 1) % phrases.length;
        }
      }
      timeout = setTimeout(tick, deleting ? 40 : 80);
    }
    timeout = setTimeout(tick, 80);
    return () => clearTimeout(timeout);
  }, []);
  return text;
}

function MagneticButton({ href, children, variant = "primary" }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  function onMove(e) {
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPos({ x: x * 0.25, y: y * 0.25 });
  }
  function onLeave() {
    setPos({ x: 0, y: 0 });
  }

  const base =
    "inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm transition-shadow";
  const styles =
    variant === "primary"
      ? "text-white shadow-[0_0_30px_rgba(124,58,237,0.3)] hover:shadow-[0_8px_40px_rgba(124,58,237,0.5)]"
      : "border border-[var(--border)] bg-[var(--surface)] backdrop-blur-md hover:border-white/20";

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12 }}
      className={`${base} ${styles}`}
      style={
        variant === "primary"
          ? { background: "linear-gradient(135deg, var(--accent), #5b21b6)" }
          : undefined
      }
    >
      {children}
    </motion.a>
  );
}

export default function Hero() {
  const typed = useTypedText();

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center flex-col text-center px-6 md:px-[60px] pt-32 pb-20 relative z-[2]"
    >
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-[18px] py-1.5 text-[0.75rem] tracking-wider uppercase mb-8 backdrop-blur-md"
        style={{ color: "var(--accent2)" }}
      >
        <span className="w-1.5 h-1.5 rounded-full animate-pulse2" style={{ background: "var(--accent2)" }} />
        Available for Opportunities
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="gradient-text-soft font-black leading-[1.05] mb-4"
        style={{ fontSize: "clamp(3rem, 8vw, 7rem)", letterSpacing: "-3px" }}
      >
        Hi, I&apos;m <span className="gradient-text">Bishwas</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="text-[var(--muted)] mb-10"
        style={{ fontSize: "clamp(1rem, 2.5vw, 1.4rem)" }}
      >
        I build{" "}
        <span className="font-mono" style={{ color: "var(--accent2)" }}>
          {typed}
        </span>
        <span className="animate-pulse">|</span>
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.6 }}
        className="flex gap-4 flex-wrap justify-center"
      >
        <MagneticButton href="#projects" variant="primary">
          <FileText size={16} /> View Projects
        </MagneticButton>
        <MagneticButton href="#contact" variant="secondary">
          <Mail size={16} /> Get in Touch
        </MagneticButton>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="mt-20 flex flex-col items-center gap-2 text-[var(--muted)] text-xs tracking-wider"
      >
        <div
          className="w-px h-[60px]"
          style={{
            background: "linear-gradient(to bottom, var(--accent), transparent)",
            animation: "scrollPulse 2s ease-in-out infinite",
          }}
        />
        <span>scroll</span>
      </motion.div>

      <style>{`
        @keyframes scrollPulse {
          0%, 100% { transform: scaleY(1); opacity: 1; }
          50% { transform: scaleY(0.5); opacity: 0.4; }
        }
      `}</style>
    </section>
  );
}
