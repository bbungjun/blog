import type { Route } from "next";
import Link from "next/link";
import { ContentCard } from "@/components/content-card";
import { filterContent, getAllTechStacks, getCollection } from "@/lib/content";

type PortfolioPageProps = {
  searchParams?: {
    q?: string;
    tech?: string;
  };
};

export default function PortfolioPage({ searchParams }: PortfolioPageProps) {
  const projects = getCollection("portfolio");
  const activeTech = searchParams?.tech || "all";
  const query = searchParams?.q || "";
  const techStacks = getAllTechStacks(projects);
  const filteredProjects = filterContent(projects, query, undefined, activeTech);

  return (
    <div>
      <h1 className="mb-2 text-4xl font-bold tracking-tight">Portfolio</h1>
      <p className="mb-8 text-muted">문제를 해결한 방식과 결과를 중심으로 정리한 프로젝트들입니다.</p>
      <form className="mb-4">
        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder="프로젝트 제목 또는 설명 검색"
          className="w-full rounded-2xl border border-line bg-card px-4 py-3 outline-none transition focus:border-ink"
        />
        <input type="hidden" name="tech" value={activeTech} />
      </form>
      <div className="mb-8 flex flex-wrap gap-2">
        <Link
          href={query ? `/portfolio?q=${encodeURIComponent(query)}` : "/portfolio"}
          className={`rounded-full border px-3 py-1 text-sm transition ${activeTech === "all" ? "border-ink bg-ink text-card" : "border-line text-muted hover:border-ink hover:text-ink"}`}
        >
          All
        </Link>
        {techStacks.map((tech) => {
          const href = (query
            ? `/portfolio?q=${encodeURIComponent(query)}&tech=${encodeURIComponent(tech)}`
            : `/portfolio?tech=${encodeURIComponent(tech)}`) as Route;

          return (
            <Link
              key={tech}
              href={href}
              className={`rounded-full border px-3 py-1 text-sm transition ${activeTech === tech ? "border-ink bg-ink text-card" : "border-line text-muted hover:border-ink hover:text-ink"}`}
            >
              {tech}
            </Link>
          );
        })}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <ContentCard
            key={project.slug}
            href={`/portfolio/${project.slug}` as Route}
            title={project.title}
            summary={project.summary}
            meta={project.publishedAt}
            tags={project.tags}
          />
        ))}
      </div>
      {filteredProjects.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-line p-6 text-sm text-muted">
          현재 조건에 맞는 프로젝트가 없습니다.
        </p>
      ) : null}
    </div>
  );
}
