import type { Route } from "next";
import Link from "next/link";
import { ContentCard } from "@/components/content-card";
import { filterContent, getAllTags, getMergedNotes } from "@/lib/content";

type NotesPageProps = {
  searchParams?: {
    q?: string;
    tag?: string;
  };
};

export default function NotesPage({ searchParams }: NotesPageProps) {
  const notes = getMergedNotes();
  const activeTag = searchParams?.tag || "all";
  const query = searchParams?.q || "";
  const tags = getAllTags(notes);
  const filteredNotes = filterContent(notes, query, activeTag);

  return (
    <div>
      <h1 className="mb-2 text-4xl font-bold tracking-tight">Notes</h1>
      <p className="mb-8 text-muted">Markdown과 Notion에서 가져온 기술 노트입니다.</p>
      <form className="mb-4">
        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder="노트 제목 또는 본문 검색"
          className="w-full rounded-2xl border border-line bg-card px-4 py-3 outline-none transition focus:border-ink"
        />
        <input type="hidden" name="tag" value={activeTag} />
      </form>
      <div className="mb-8 flex flex-wrap gap-2">
        <Link
          href={query ? `/notes?q=${encodeURIComponent(query)}` : "/notes"}
          className={`rounded-full border px-3 py-1 text-sm transition ${activeTag === "all" ? "border-ink bg-ink text-card" : "border-line text-muted hover:border-ink hover:text-ink"}`}
        >
          All
        </Link>
        {tags.map((tag) => {
          const href = (query
            ? `/notes?q=${encodeURIComponent(query)}&tag=${encodeURIComponent(tag)}`
            : `/notes?tag=${encodeURIComponent(tag)}`) as Route;

          return (
            <Link
              key={tag}
              href={href}
              className={`rounded-full border px-3 py-1 text-sm transition ${activeTag === tag ? "border-ink bg-ink text-card" : "border-line text-muted hover:border-ink hover:text-ink"}`}
            >
              #{tag}
            </Link>
          );
        })}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {filteredNotes.map((note) => (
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
      {filteredNotes.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-line p-6 text-sm text-muted">
          현재 조건에 맞는 노트가 없습니다.
        </p>
      ) : null}
    </div>
  );
}
