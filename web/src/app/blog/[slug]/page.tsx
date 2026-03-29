import type { Route } from "next";
import { notFound } from "next/navigation";
import { ContentCard } from "@/components/content-card";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import { findBySlug, getRelatedContent } from "@/lib/content";

export default function BlogDetailPage({ params }: { params: { slug: string } }) {
  const item = findBySlug("blog", params.slug);
  if (!item) {
    notFound();
  }

  const relatedNotes = getRelatedContent("notes", item.slug, item.tags || [], 2);
  const relatedPosts = getRelatedContent("blog", item.slug, item.tags || [], 2);

  return (
    <div className="mx-auto max-w-4xl space-y-10">
      <section className="rounded-[2rem] border border-glass-border bg-glass p-8 backdrop-blur-xl">
        <p className="mb-3 text-sm uppercase tracking-[0.22em] text-foreground-tertiary">
          {item.publishedAt} · {item.category || "general"}
        </p>
        <h1 className="mb-4 text-4xl font-bold tracking-[-0.03em]">{item.title}</h1>
        <p className="mb-5 max-w-2xl text-base leading-8 text-foreground-secondary">{item.summary}</p>
        <div className="flex flex-wrap gap-2">
          {item.tags?.map((tag) => (
            <span key={tag} className="rounded-full border border-glass-border px-3 py-1 text-xs text-foreground-secondary">
              #{tag}
            </span>
          ))}
        </div>
      </section>

      <section className="rounded-[2rem] border border-glass-border bg-background-secondary/70 p-8">
        <MarkdownRenderer content={item.content} />
      </section>

      {relatedPosts.length > 0 ? (
        <section>
          <h2 className="mb-4 text-2xl font-semibold tracking-tight">Related Posts</h2>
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
