import type { Route } from "next";
import Link from "next/link";
import { ContentCard, BentoCard } from "@/components/content-card";
import { AnimatedSection, BlurIn, CountUp, StaggerChildren, StaggerItem, Typewriter } from "@/components/motion";
import { ArrowRight, Briefcase, FileText, Play, Sparkles } from "lucide-react";
import { getCollection, getMergedNotes } from "@/lib/content";

const skillCloud = ["React", "Node", "TypeScript", "Python", "AWS", "Docker", "K8s", "Go"];

export default function HomePage() {
  const blog = getCollection("blog").slice(0, 4);
  const portfolio = getCollection("portfolio").slice(0, 3);
  const notes = getMergedNotes().slice(0, 2);

  return (
    <div className="space-y-28 pb-20 md:space-y-36">
      <section className="relative overflow-hidden rounded-[2rem] border border-glass-border/80 px-6 py-16 sm:px-8 md:px-12 md:py-24">
        <div className="hero-grid absolute inset-0 opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_38%)]" />
        <div className="absolute -left-20 top-10 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-pink-500/10 blur-3xl" />

        <div className="relative grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_320px] lg:items-end">
          <div>
            <AnimatedSection>
              <span className="section-label">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                Hi, I&apos;m Youngjun
              </span>
            </AnimatedSection>

            <AnimatedSection delay={0.08}>
              <div className="mt-8 max-w-4xl">
                <p className="text-sm font-semibold uppercase tracking-[0.32em] text-foreground-tertiary">
                  Developer + Creator
                </p>
                <h1 className="mt-4 text-5xl font-extrabold leading-[1.02] tracking-[-0.04em] text-foreground md:text-7xl md:leading-[0.96]">
                  <Typewriter text="Developer | Creator | Storyteller" />
                </h1>
              </div>
            </AnimatedSection>

            <BlurIn delay={0.16}>
              <p className="mt-8 max-w-2xl text-base leading-8 text-foreground-secondary md:text-lg">
                코드로 문제를 해결하고, 글로 정리합니다. 블로그와 포트폴리오,
                기록형 노트를 하나의 개인 플랫폼 안에서 자연스럽게 연결했습니다.
              </p>
            </BlurIn>

            <AnimatedSection delay={0.24}>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/resume" className="btn-primary group">
                  <FileText className="h-4 w-4" />
                  View Resume
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link href="/blog" className="btn-secondary group">
                  <Play className="h-4 w-4" />
                  Read Blog
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={0.3} direction="left">
            <div className="mesh-panel rounded-[1.75rem] border border-glass-border p-6 shadow-2xl shadow-black/20">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-foreground-tertiary">
                Snapshot
              </p>
              <div className="mt-8 space-y-6">
                <div className="flex items-end justify-between border-b border-glass-border pb-4">
                  <div>
                    <p className="text-sm text-foreground-tertiary">Published</p>
                    <p className="mt-2 text-4xl font-bold tracking-[-0.03em] text-foreground">
                      <CountUp end={blog.length + notes.length + portfolio.length} suffix="+" />
                    </p>
                  </div>
                  <span className="rounded-full border border-glass-border px-3 py-1 text-xs text-foreground-secondary">
                    since 2026
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="rounded-2xl bg-background/50 p-4">
                    <p className="text-foreground-tertiary">Blog</p>
                    <p className="mt-2 text-2xl font-semibold text-foreground">{blog.length}+</p>
                  </div>
                  <div className="rounded-2xl bg-background/50 p-4">
                    <p className="text-foreground-tertiary">Projects</p>
                    <p className="mt-2 text-2xl font-semibold text-foreground">{portfolio.length}+</p>
                  </div>
                  <div className="rounded-2xl bg-background/50 p-4">
                    <p className="text-foreground-tertiary">Notes</p>
                    <p className="mt-2 text-2xl font-semibold text-foreground">{notes.length}+</p>
                  </div>
                  <div className="rounded-2xl bg-background/50 p-4">
                    <p className="text-foreground-tertiary">Focus</p>
                    <p className="mt-2 text-base font-semibold text-foreground">Build + Record</p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section>
        <AnimatedSection className="mb-8 md:mb-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="section-label">Featured Content</span>
              <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] md:text-5xl">
                Bento grid for the latest work.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-foreground-secondary md:text-base">
              최신 블로그 글, 노트, 프로젝트와 간단한 소개를 한 화면에서 읽히도록 재구성했습니다.
            </p>
          </div>
        </AnimatedSection>

        <StaggerChildren className="grid gap-5 lg:grid-cols-12" staggerDelay={0.1}>
          <StaggerItem className="lg:col-span-6 lg:row-span-2">
            <Link href={blog[0] ? (`/blog/${blog[0].slug}` as Route) : "/blog"} className="group block h-full">
              <div className="mesh-panel relative flex h-full min-h-[420px] overflow-hidden rounded-[1.75rem] border border-glass-border p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_32%)]" />
                <div className="relative flex h-full flex-col justify-between">
                  <div>
                    <span className="section-label">Featured Blog</span>
                    <h3 className="mt-6 max-w-lg text-3xl font-bold tracking-[-0.03em] text-foreground">
                      {blog[0]?.title || "Coming Soon"}
                    </h3>
                    <p className="mt-4 max-w-xl text-sm leading-7 text-foreground-secondary md:text-base">
                      {blog[0]?.summary || "새로운 블로그 글이 곧 업로드됩니다."}
                    </p>
                  </div>
                  <div className="flex items-end justify-between gap-4">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-background/70 backdrop-blur">
                      <Play className="h-8 w-8 text-foreground transition-transform duration-300 group-hover:scale-110" fill="currentColor" />
                    </div>
                    <span className="text-link">
                      Read article
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </StaggerItem>

          <StaggerItem className="lg:col-span-3">
            <BentoCard className="h-full min-h-[250px]">
              <div className="flex h-full flex-col">
                <span className="section-label w-fit">Latest Note</span>
                <h3 className="mt-6 text-2xl font-semibold tracking-[-0.02em] text-foreground">
                  {notes[0]?.title || "Coming Soon"}
                </h3>
                <p className="mt-4 flex-1 text-sm leading-7 text-foreground-secondary">
                  {notes[0]?.summary || "새로운 노트가 곧 업로드됩니다."}
                </p>
                <Link href={notes[0] ? (`/notes/${notes[0].slug}` as Route) : "/notes"} className="text-link mt-6">
                  Read note
                </Link>
              </div>
            </BentoCard>
          </StaggerItem>

          <StaggerItem className="lg:col-span-3">
            <BentoCard className="h-full min-h-[250px]">
                <div className="grid h-full grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-foreground-tertiary">Posts</p>
                    <p className="mt-2 text-4xl font-bold tracking-[-0.04em] text-foreground">
                      <CountUp end={blog.length + notes.length} suffix="+" />
                    </p>
                  </div>
                <div>
                  <p className="text-sm text-foreground-tertiary">Projects</p>
                  <p className="mt-2 text-4xl font-bold tracking-[-0.04em] text-foreground">
                    <CountUp end={portfolio.length} suffix="+" />
                  </p>
                </div>
                <div>
                  <p className="text-sm text-foreground-tertiary">Years</p>
                  <p className="mt-2 text-4xl font-bold tracking-[-0.04em] gradient-text">5+</p>
                </div>
                <div>
                  <p className="text-sm text-foreground-tertiary">Mode</p>
                  <p className="mt-2 text-lg font-semibold text-foreground">Ship fast</p>
                </div>
              </div>
            </BentoCard>
          </StaggerItem>

          <StaggerItem className="lg:col-span-5">
            <Link href={portfolio[0] ? (`/portfolio/${portfolio[0].slug}` as Route) : "/portfolio"} className="group block h-full">
              <BentoCard className="h-full min-h-[320px]">
                <div className="flex h-full flex-col">
                  <div className="flex items-center justify-between">
                    <span className="section-label">Featured Project</span>
                    <Briefcase className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="mt-6 text-3xl font-bold tracking-[-0.03em] text-foreground">
                    {portfolio[0]?.title || "Coming Soon"}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-foreground-secondary">
                    {portfolio[0]?.summary || "새로운 프로젝트가 곧 업로드됩니다."}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {(portfolio[0]?.techStack?.slice(0, 4) || ["Next.js", "TypeScript", "Node", "AWS"]).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-glass-border bg-background/50 px-3 py-1 text-xs font-medium text-foreground-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto pt-8">
                    <span className="text-link">View case study</span>
                  </div>
                </div>
              </BentoCard>
            </Link>
          </StaggerItem>

          <StaggerItem className="lg:col-span-7">
            <BentoCard className="h-full min-h-[320px]">
              <div className="flex h-full flex-col justify-between gap-8">
                <div>
                  <span className="section-label">About Snippet</span>
                  <p className="mt-6 max-w-2xl text-lg leading-8 text-foreground-secondary">
                    제품을 만들 때는 명확한 구조와 빠른 실행을 우선하고, 콘텐츠를 만들 때는
                    기술적인 맥락과 사람의 이야기를 함께 전달하려고 합니다.
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-foreground-tertiary">
                    Skills Cloud
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {skillCloud.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-glass-border bg-background/60 px-4 py-2 text-sm font-medium text-foreground-secondary transition-transform duration-300 hover:-translate-y-1 hover:text-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </BentoCard>
          </StaggerItem>
        </StaggerChildren>
      </section>

      <section>
        <AnimatedSection className="mb-8 md:mb-10">
          <div className="flex items-end justify-between gap-6">
            <div>
              <span className="section-label">Recent Blog Posts</span>
              <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] md:text-5xl">
                Latest writing and build logs.
              </h2>
            </div>
            <Link href="/blog" className="text-link hidden md:inline-flex">
              View all
            </Link>
          </div>
        </AnimatedSection>

        <StaggerChildren className="grid gap-5 md:grid-cols-2 xl:grid-cols-4" staggerDelay={0.1}>
          {blog.map((post) => (
            <StaggerItem key={post.slug}>
              <ContentCard
                href={`/blog/${post.slug}` as Route}
                title={post.title}
                summary={post.summary}
                meta={`${post.publishedAt} · ${post.category || "general"}`}
                tags={post.tags}
                type="blog"
              />
            </StaggerItem>
          ))}
        </StaggerChildren>
      </section>

      <section>
        <AnimatedSection>
          <div className="mesh-panel relative overflow-hidden rounded-[2rem] border border-glass-border p-8 md:p-12">
            <div className="absolute -right-16 -top-12 h-48 w-48 rounded-full bg-accent/20 blur-3xl" />
            <div className="absolute -bottom-20 left-0 h-56 w-56 rounded-full bg-pink-500/10 blur-3xl" />
            <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <span className="section-label">Collaboration</span>
                <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] md:text-5xl">
                  함께 만들 프로젝트가 있다면 바로 이야기합시다.
                </h2>
                <p className="mt-4 text-sm leading-7 text-foreground-secondary md:text-base">
                  제품 개발, 기술 콘텐츠, 개인 브랜딩 웹까지. 필요한 결과물 중심으로 빠르게 정리합니다.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href="mailto:hello@example.com" className="btn-primary">
                  Contact
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link href="/portfolio" className="btn-secondary">
                  View Portfolio
                </Link>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}
