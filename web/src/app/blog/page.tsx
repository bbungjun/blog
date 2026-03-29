import type { Route } from "next";
import Link from "next/link";
import { ContentCard } from "@/components/content-card";
import { filterContent, getAllCategories, getAllTags, getCollection } from "@/lib/content";

type BlogPageProps = {
  searchParams?: {
    q?: string;
    tag?: string;
    category?: string;
  };
};

export default function BlogPage({ searchParams }: BlogPageProps) {
  const posts = getCollection("blog");
  const activeTag = searchParams?.tag || "all";
  const activeCategory = searchParams?.category || "all";
  const query = searchParams?.q || "";
  const tags = getAllTags(posts);
  const categories = getAllCategories(posts);
  const filteredPosts = filterContent(posts, query, activeTag, undefined, activeCategory);

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-glass-border bg-glass p-8 backdrop-blur-xl">
        <span className="section-label">Blog</span>
        <h1 className="mt-5 text-4xl font-bold tracking-[-0.03em] md:text-5xl">Markdown publishing workflow</h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-foreground-secondary">
          Velog, Tistory, Notion에서 정리한 글을 그대로 옮겨 적을 수 있게 Markdown 중심으로 구성했습니다.
          카테고리와 태그로 분류하고, 로컬 파일 기반으로 직접 운영할 수 있습니다.
        </p>
      </section>

      <form className="grid gap-4 rounded-[1.5rem] border border-glass-border bg-background-secondary/70 p-5 md:grid-cols-[minmax(0,1fr)_220px]">
        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder="제목, 요약, 본문 검색"
          className="w-full rounded-2xl border border-glass-border bg-background/60 px-4 py-3 outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/20"
        />
        <input type="hidden" name="tag" value={activeTag} />
        <input type="hidden" name="category" value={activeCategory} />
        <Link href="/admin/blog" className="btn-primary justify-center">
          Manage Posts
        </Link>
      </form>

      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <Link
            href={query ? `/blog?q=${encodeURIComponent(query)}&category=${encodeURIComponent(activeCategory)}` : activeCategory === "all" ? "/blog" : `/blog?category=${encodeURIComponent(activeCategory)}`}
            className={`rounded-full border px-3 py-1 text-sm transition ${
              activeTag === "all"
                ? "border-accent bg-accent text-white"
                : "border-glass-border text-foreground-secondary hover:border-accent hover:text-foreground"
            }`}
          >
            All tags
          </Link>
          {tags.map((tag) => {
            const href = (query
              ? `/blog?q=${encodeURIComponent(query)}&tag=${encodeURIComponent(tag)}&category=${encodeURIComponent(activeCategory)}`
              : activeCategory === "all"
                ? `/blog?tag=${encodeURIComponent(tag)}`
                : `/blog?tag=${encodeURIComponent(tag)}&category=${encodeURIComponent(activeCategory)}`) as Route;

            return (
              <Link
                key={tag}
                href={href}
                className={`rounded-full border px-3 py-1 text-sm transition ${
                  activeTag === tag
                    ? "border-accent bg-accent text-white"
                    : "border-glass-border text-foreground-secondary hover:border-accent hover:text-foreground"
                }`}
              >
                #{tag}
              </Link>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href={query ? `/blog?q=${encodeURIComponent(query)}&tag=${encodeURIComponent(activeTag)}` : activeTag === "all" ? "/blog" : `/blog?tag=${encodeURIComponent(activeTag)}`}
            className={`rounded-full border px-3 py-1 text-sm transition ${
              activeCategory === "all"
                ? "border-accent-secondary bg-accent-secondary text-white"
                : "border-glass-border text-foreground-secondary hover:border-accent-secondary hover:text-foreground"
            }`}
          >
            All categories
          </Link>
          {categories.map((category) => {
            const href = (query
              ? `/blog?q=${encodeURIComponent(query)}&tag=${encodeURIComponent(activeTag)}&category=${encodeURIComponent(category)}`
              : activeTag === "all"
                ? `/blog?category=${encodeURIComponent(category)}`
                : `/blog?tag=${encodeURIComponent(activeTag)}&category=${encodeURIComponent(category)}`) as Route;

            return (
              <Link
                key={category}
                href={href}
                className={`rounded-full border px-3 py-1 text-sm capitalize transition ${
                  activeCategory === category
                    ? "border-accent-secondary bg-accent-secondary text-white"
                    : "border-glass-border text-foreground-secondary hover:border-accent-secondary hover:text-foreground"
                }`}
              >
                {category}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredPosts.map((post) => (
          <ContentCard
            key={post.slug}
            href={`/blog/${post.slug}` as Route}
            title={post.title}
            summary={post.summary}
            meta={`${post.publishedAt} · ${(post.category || "general").toUpperCase()}`}
            tags={post.tags}
            type="blog"
          />
        ))}
      </div>

      {filteredPosts.length === 0 ? (
        <p className="rounded-[1.5rem] border border-dashed border-glass-border p-6 text-sm text-foreground-secondary">
          현재 조건에 맞는 블로그 글이 없습니다.
        </p>
      ) : null}
    </div>
  );
}
