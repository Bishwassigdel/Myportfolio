"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#projects", label: "Projects" },
  { href: "/#testimonials", label: "Testimonials" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between border-b border-[var(--border)] backdrop-blur-xl transition-[padding] duration-300 ${
        scrolled ? "py-3.5 px-6 md:px-[60px]" : "py-5 px-6 md:px-[60px]"
      }`}
      style={{ background: "rgba(5,5,8,0.6)" }}
    >
      <Link href="/" className="text-xl font-extrabold tracking-tight gradient-text">
        BS.
      </Link>

      <ul className="hidden md:flex gap-9 list-none">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="text-[0.875rem] font-medium text-[var(--muted)] hover:text-[var(--text)] transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 group-hover:w-full transition-all duration-300 bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)]" />
            </Link>
          </li>
        ))}
      </ul>

      <button
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="md:hidden text-[var(--text)]"
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-full left-0 right-0 flex flex-col gap-1 p-4 border-b border-[var(--border)] list-none"
            style={{ background: "rgba(5,5,8,0.95)" }}
          >
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 px-2 text-[var(--text)] text-sm font-medium rounded-lg hover:bg-[var(--surface)]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </nav>
  );
}
