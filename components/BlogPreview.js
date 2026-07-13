import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { getBlogPosts } from "@/lib/db";
import RevealOnScroll from "./RevealOnScroll";

export default function BlogPreview() {
  const posts = getBlogPosts().slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section id="writing" className="relative z-[2]">
      <div className="max-w-[1100px] mx-auto px-6 md:px-[60px] py-24">
        <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
          <div>
            <RevealOnScroll>
              <div className="section-label">writing</div>
            </RevealOnScroll>
            <RevealOnScroll delay={0.1}>
              <h2 className="section-title">
                From the <span className="gradient-text">blog</span>
              </h2>
            </RevealOnScroll>
          </div>
          <RevealOnScroll delay={0.15}>
            <Link
              href="/blog"
              data-cursor-hover
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent2)] hover:gap-2.5 transition-all"
            >
              View all posts <ArrowUpRight size={16} />
            </Link>
          </RevealOnScroll>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <RevealOnScroll key={post.slug} delay={0.05 * i}>
              <Link
                href={`/blog/${post.slug}`}
                data-cursor-hover
                className="card-surface rounded-2xl p-7 flex flex-col h-full hover:border-[rgba(124,58,237,0.3)] transition-colors group"
              >
                <div className="flex gap-2 flex-wrap mb-4">
                  {post.tags.slice(0, 2).map((t) => (
                    <span
                      key={t}
                      className="text-[0.65rem] px-2.5 py-1 rounded-full font-mono"
                      style={{ background: "rgba(6,182,212,0.12)", color: "var(--accent2)" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="font-bold text-lg mb-3 leading-snug group-hover:text-[var(--accent2)] transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-[#94a3b8] leading-relaxed mb-5 flex-1">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-[var(--muted)] font-mono">
                  <Clock size={12} /> {post.readMinutes} min read
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
