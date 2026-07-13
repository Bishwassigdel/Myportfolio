import Link from "next/link";
import { Clock, ArrowLeft } from "lucide-react";
import { getBlogPosts } from "@/lib/db";

export const metadata = {
  title: "Blog | Bishwas Sigdel",
  description: "Notes on backend architecture, real-time systems, and API design.",
};

export default function BlogIndex() {
  const posts = getBlogPosts();

  return (
    <section className="relative z-[2] min-h-screen">
      <div className="max-w-[800px] mx-auto px-6 md:px-[60px] pt-32 pb-24">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-[var(--text)] mb-10 transition-colors"
        >
          <ArrowLeft size={14} /> Back home
        </Link>

        <div className="section-label">writing</div>
        <h1 className="section-title mb-12">
          The <span className="gradient-text">blog</span>
        </h1>

        <div className="space-y-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block card-surface rounded-2xl p-7 hover:border-[rgba(124,58,237,0.3)] transition-colors group"
            >
              <div className="flex gap-2 flex-wrap mb-4">
                {post.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[0.65rem] px-2.5 py-1 rounded-full font-mono"
                    style={{ background: "rgba(6,182,212,0.12)", color: "var(--accent2)" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
              <h2 className="font-bold text-xl mb-3 group-hover:text-[var(--accent2)] transition-colors">
                {post.title}
              </h2>
              <p className="text-sm text-[#94a3b8] leading-relaxed mb-4">{post.excerpt}</p>
              <div className="flex items-center gap-4 text-xs text-[var(--muted)] font-mono">
                <span>{new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</span>
                <span className="flex items-center gap-1.5">
                  <Clock size={12} /> {post.readMinutes} min read
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
