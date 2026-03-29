import type { Route } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import { findBySlug, getMergedNotes } from "@/lib/content";

export default function NoteDetailPage({ params }: { params: { slug: string } }) {
  const item = findBySlug("notes", params.slug);
  if (!item) {
    notFound();
  }

  const notes = getMergedNotes();
  const currentIndex = notes.findIndex((note) => note.slug === item.slug);
  const prev = currentIndex < notes.length - 1 ? notes[currentIndex + 1] : null;
  const next = currentIndex > 0 ? notes[currentIndex - 1] : null;

  return (
    <div className="mx-auto max-w-4xl space-y-10">
      <section className="rounded-3xl border border-line bg-card p-8">
        <p className="mb-3 text-sm uppercase tracking-[0.2em] text-muted">
          {item.publishedAt} · source: {item.source}
        </p>
        <h1 className="mb-4 text-4xl font-bold tracking-tight">{item.title}</h1>
        <p className="mb-5 max-w-2xl text-base text-muted">{item.summary}</p>
        <div className="flex flex-wrap gap-2">
          {item.tags?.map((tag) => (
            <span key={tag} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
              #{tag}
            </span>
          ))}
        </div>
      </section>

      <MarkdownRenderer content={item.content} />

      <section className="grid gap-4 md:grid-cols-2">
        {prev ? (
          <Link href={`/notes/${prev.slug}` as Route} className="rounded-2xl border border-line bg-card p-5 transition hover:-translate-y-1 hover:shadow-lg">
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-muted">Previous</p>
            <h2 className="text-lg font-semibold tracking-tight">{prev.title}</h2>
          </Link>
        ) : <div />}
        {next ? (
          <Link href={`/notes/${next.slug}` as Route} className="rounded-2xl border border-line bg-card p-5 text-right transition hover:-translate-y-1 hover:shadow-lg">
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-muted">Next</p>
            <h2 className="text-lg font-semibold tracking-tight">{next.title}</h2>
          </Link>
        ) : null}
      </section>
    </div>
  );
}
