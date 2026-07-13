import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, ArrowLeft } from "lucide-react";
import { getBlogPost, getBlogPosts } from "@/lib/db";

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }) {
  const post = getBlogPost(params.slug);
  if (!post) return {};
  return {
    title: `${post.title} | Bishwas Sigdel`,
    description: post.excerpt,
  };
}

export default function BlogPost({ params }) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  const paragraphs = post.content.split("\n\n");

  return (
    <article className="relative z-[2] min-h-screen">
      <div className="max-w-[700px] mx-auto px-6 md:px-[60px] pt-32 pb-24">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-[var(--text)] mb-10 transition-colors"
        >
          <ArrowLeft size={14} /> All posts
        </Link>

        <div className="flex gap-2 flex-wrap mb-6">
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

        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-5 leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center gap-4 text-sm text-[var(--muted)] font-mono mb-12">
          <span>
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={14} /> {post.readMinutes} min read
          </span>
        </div>

        <div className="space-y-5">
          {paragraphs.map((p, i) => (
            <p key={i} className="text-[#cbd5e1] leading-[1.85] text-[1.05rem]">
              {p}
            </p>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-[var(--border)]">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 text-sm font-semibold"
            style={{ color: "var(--accent2)" }}
          >
            Have a project in mind? Let&apos;s talk →
          </Link>
        </div>
      </div>
    </article>
  );
}
