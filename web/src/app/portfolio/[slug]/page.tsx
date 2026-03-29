import type { Route } from "next";
import { ContentCard } from "@/components/content-card";
import { notFound } from "next/navigation";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import { findBySlug, getRelatedContent } from "@/lib/content";

export default function PortfolioDetailPage({ params }: { params: { slug: string } }) {
  const item = findBySlug("portfolio", params.slug);
  if (!item) {
    notFound();
  }

  const relatedNotes = getRelatedContent("notes", item.slug, item.tags || [], 2);
  const relatedPosts = getRelatedContent("blog", item.slug, item.tags || [], 2);

  return (
    <div className="mx-auto max-w-4xl space-y-10">
      <section className="rounded-3xl border border-line bg-card p-8">
        <p className="mb-3 text-sm uppercase tracking-[0.2em] text-muted">{item.publishedAt}</p>
        <h1 className="mb-4 text-4xl font-bold tracking-tight">{item.title}</h1>
        <p className="mb-6 max-w-2xl text-base text-muted">{item.summary}</p>
        <div className="grid gap-4 border-t border-line pt-6 md:grid-cols-3">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted">Role</p>
            <p className="mt-2 text-sm">{item.role || "-"}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted">Period</p>
            <p className="mt-2 text-sm">{item.period || "-"}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted">Tech Stack</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {item.techStack?.length ? item.techStack.map((tech) => (
                <span key={tech} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                  {tech}
                </span>
              )) : <span className="text-sm">-</span>}
            </div>
          </div>
        </div>
        {item.links && Object.keys(item.links).length > 0 ? (
          <div className="mt-6 flex flex-wrap gap-3">
            {Object.entries(item.links).map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-ink px-4 py-2 text-sm transition hover:bg-ink hover:text-card"
              >
                {label}
              </a>
            ))}
          </div>
        ) : null}
      </section>

      <MarkdownRenderer content={item.content} />

      {relatedPosts.length > 0 ? (
        <section>
          <h2 className="mb-4 text-2xl font-semibold tracking-tight">Related Blog Posts</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {relatedPosts.map((post) => (
              <ContentCard
                key={post.slug}
                href={`/blog/${post.slug}` as Route}
                title={post.title}
                summary={post.summary}
                meta={`${post.publishedAt} · ${post.category || "general"}`}
                tags={post.tags}
                type="blog"
              />
            ))}
          </div>
        </section>
      ) : null}

      {relatedNotes.length > 0 ? (
        <section>
          <h2 className="mb-4 text-2xl font-semibold tracking-tight">Related Notes</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {relatedNotes.map((note) => (
              <ContentCard
                key={note.slug}
                href={`/notes/${note.slug}` as Route}
                title={note.title}
                summary={note.summary}
                meta={`${note.publishedAt} · ${note.source}`}
                tags={note.tags}
              />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
