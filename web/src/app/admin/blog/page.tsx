"use client";

import { useEffect, useState, useTransition } from "react";

type BlogEditorPayload = {
  title: string;
  slug: string;
  publishedAt: string;
  summary: string;
  category: string;
  tags: string[];
  draft: boolean;
  content: string;
  videoUrl: string;
};

type BlogListItem = BlogEditorPayload;

const emptyForm: BlogEditorPayload = {
  title: "",
  slug: "",
  publishedAt: new Date().toISOString().slice(0, 10),
  summary: "",
  category: "general",
  tags: [],
  draft: false,
  content: "## 새 글\n\n여기에 Notion / Velog / Tistory Markdown을 붙여넣으세요.\n",
  videoUrl: "",
};

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogListItem[]>([]);
  const [form, setForm] = useState<BlogEditorPayload>(emptyForm);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [tagsText, setTagsText] = useState("");
  const [status, setStatus] = useState<string>("");
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    void loadPosts();
  }, []);

  async function loadPosts(nextSlug?: string | null) {
    const response = await fetch("/api/content/blog", { cache: "no-store" });
    const data = (await response.json()) as BlogListItem[];
    setPosts(data);

    if (!nextSlug) {
      return;
    }

    const target = data.find((item) => item.slug === nextSlug);
    if (target) {
      setSelectedSlug(target.slug);
      setForm(target);
      setTagsText(target.tags.join(", "));
    }
  }

  async function selectPost(slug: string) {
    const response = await fetch(`/api/content/blog/${slug}`, { cache: "no-store" });
    const data = (await response.json()) as BlogEditorPayload;
    setSelectedSlug(slug);
    setForm(data);
    setTagsText(data.tags.join(", "));
    setStatus("");
  }

  function resetForm() {
    setSelectedSlug(null);
    setForm(emptyForm);
    setTagsText("");
    setStatus("");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");

    const payload = {
      ...form,
      tags: tagsText.split(",").map((tag) => tag.trim()).filter(Boolean),
      category: form.category.trim() || "general",
    };

    const method = selectedSlug ? "PATCH" : "POST";
    const endpoint = selectedSlug ? `/api/content/blog/${selectedSlug}` : "/api/content/blog";
    const response = await fetch(endpoint, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const error = await response.json();
      setStatus(error.error || "저장에 실패했습니다.");
      return;
    }

    const saved = (await response.json()) as BlogEditorPayload | null;
    setStatus(selectedSlug ? "게시글을 수정했습니다." : "새 게시글을 생성했습니다.");
    startTransition(() => {
      void loadPosts(saved?.slug || null);
    });
  }

  async function handleDelete() {
    if (!selectedSlug) {
      return;
    }

    if (!window.confirm(`"${selectedSlug}" 게시글을 삭제할까요?`)) {
      return;
    }

    const response = await fetch(`/api/content/blog/${selectedSlug}`, { method: "DELETE" });
    if (!response.ok) {
      const error = await response.json();
      setStatus(error.error || "삭제에 실패했습니다.");
      return;
    }

    setStatus("게시글을 삭제했습니다.");
    resetForm();
    startTransition(() => {
      void loadPosts();
    });
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
      <aside className="rounded-[1.75rem] border border-glass-border bg-background-secondary/70 p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-foreground-tertiary">Admin</p>
            <h1 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-foreground">Blog Manager</h1>
          </div>
          <button type="button" onClick={resetForm} className="rounded-full border border-glass-border px-4 py-2 text-sm text-foreground-secondary transition hover:text-foreground">
            New
          </button>
        </div>

        <div className="mt-4 rounded-2xl border border-glass-border bg-glass p-4 text-sm leading-7 text-foreground-secondary">
          <p>Notion, Velog, Tistory의 Markdown을 그대로 붙여넣고 카테고리만 정리하면 됩니다.</p>
          <p className="mt-2">저장은 `web/content/blog/*.md` 파일로 기록됩니다.</p>
        </div>

        <div className="mt-5 space-y-3">
          {posts.map((post) => (
            <button
              key={post.slug}
              type="button"
              onClick={() => void selectPost(post.slug)}
              className={`w-full rounded-2xl border p-4 text-left transition ${
                selectedSlug === post.slug
                  ? "border-accent bg-accent/10"
                  : "border-glass-border bg-background/50 hover:border-accent/40"
              }`}
            >
              <p className="text-xs uppercase tracking-[0.2em] text-foreground-tertiary">
                {post.publishedAt} · {post.category}
              </p>
              <p className="mt-2 font-semibold text-foreground">{post.title}</p>
              <p className="mt-2 line-clamp-2 text-sm text-foreground-secondary">{post.summary}</p>
            </button>
          ))}
          {posts.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-glass-border p-4 text-sm text-foreground-secondary">
              아직 게시글이 없습니다.
            </p>
          ) : null}
        </div>
      </aside>

      <section className="rounded-[1.75rem] border border-glass-border bg-glass p-6 backdrop-blur-xl md:p-8">
        <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-foreground-tertiary">
              Editor
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-foreground">
              {selectedSlug ? "Edit Post" : "Create Post"}
            </h2>
          </div>
          <p className="text-sm text-foreground-secondary">
            {status || (isPending ? "목록 갱신 중..." : "Markdown으로 글을 관리합니다.")}
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="grid gap-5 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-medium text-foreground-secondary">Title</span>
              <input
                value={form.title}
                onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
                className="w-full rounded-2xl border border-glass-border bg-background/60 px-4 py-3 outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/20"
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-medium text-foreground-secondary">Slug</span>
              <input
                value={form.slug}
                onChange={(event) => setForm((current) => ({ ...current, slug: event.target.value }))}
                placeholder="비워두면 제목 기반으로 생성"
                className="w-full rounded-2xl border border-glass-border bg-background/60 px-4 py-3 outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/20"
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-medium text-foreground-secondary">Published At</span>
              <input
                type="date"
                value={form.publishedAt}
                onChange={(event) => setForm((current) => ({ ...current, publishedAt: event.target.value }))}
                className="w-full rounded-2xl border border-glass-border bg-background/60 px-4 py-3 outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/20"
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-medium text-foreground-secondary">Category</span>
              <input
                value={form.category}
                onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
                placeholder="engineering, career, review ..."
                className="w-full rounded-2xl border border-glass-border bg-background/60 px-4 py-3 outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/20"
              />
            </label>
          </div>

          <label className="space-y-2 block">
            <span className="text-sm font-medium text-foreground-secondary">Summary</span>
            <textarea
              value={form.summary}
              onChange={(event) => setForm((current) => ({ ...current, summary: event.target.value }))}
              rows={3}
              className="w-full rounded-2xl border border-glass-border bg-background/60 px-4 py-3 outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/20"
            />
          </label>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-medium text-foreground-secondary">Tags</span>
              <input
                value={tagsText}
                onChange={(event) => setTagsText(event.target.value)}
                placeholder="nextjs, markdown, notion"
                className="w-full rounded-2xl border border-glass-border bg-background/60 px-4 py-3 outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/20"
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-medium text-foreground-secondary">Optional Video URL</span>
              <input
                value={form.videoUrl}
                onChange={(event) => setForm((current) => ({ ...current, videoUrl: event.target.value }))}
                placeholder="필요하면 영상 링크를 함께 저장"
                className="w-full rounded-2xl border border-glass-border bg-background/60 px-4 py-3 outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/20"
              />
            </label>
          </div>

          <label className="flex items-center gap-3 text-sm text-foreground-secondary">
            <input
              type="checkbox"
              checked={form.draft}
              onChange={(event) => setForm((current) => ({ ...current, draft: event.target.checked }))}
              className="h-4 w-4 rounded border-glass-border bg-background/60"
            />
            Draft로 저장
          </label>

          <label className="space-y-2 block">
            <span className="text-sm font-medium text-foreground-secondary">Markdown</span>
            <textarea
              value={form.content}
              onChange={(event) => setForm((current) => ({ ...current, content: event.target.value }))}
              rows={22}
              className="min-h-[520px] w-full rounded-[1.5rem] border border-glass-border bg-background/70 px-4 py-4 font-mono text-sm leading-7 outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/20"
            />
          </label>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="submit" className="btn-primary" disabled={isPending}>
              {selectedSlug ? "Update Post" : "Create Post"}
            </button>
            <button type="button" onClick={handleDelete} disabled={!selectedSlug || isPending} className="btn-secondary disabled:cursor-not-allowed disabled:opacity-50">
              Delete Post
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
