import type { Route } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe, Link as LinkIcon, Mail, Send } from "lucide-react";

const quickLinks = [
  { href: "/blog", label: "Blog" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/resume", label: "Resume" },
  { href: "/notes", label: "Notes" },
  { href: "/admin/blog", label: "Manage" },
] satisfies { href: Route; label: string }[];

const socialLinks = [
  { href: "https://github.com", label: "GitHub", icon: LinkIcon },
  { href: "https://linkedin.com", label: "LinkedIn", icon: Globe },
  { href: "https://twitter.com", label: "Twitter", icon: Send },
  { href: "mailto:hello@example.com", label: "Email", icon: Mail },
];

export function AppFooter() {
  return (
    <footer className="mt-32 border-t border-glass-border bg-background-secondary/70">
      <div className="mx-auto max-w-[1400px] px-5 py-16 md:py-20">
        <div className="rounded-[2rem] border border-glass-border bg-glass p-8 backdrop-blur-xl md:p-10">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <Link href="/" className="inline-flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-glass-border bg-background-tertiary text-sm font-semibold text-foreground">
                  YJ
                </span>
                <span>
                  <span className="block text-sm font-semibold uppercase tracking-[0.26em] text-foreground-secondary">
                    Blogfolio
                  </span>
                  <span className="mt-1 block text-2xl font-bold text-foreground">
                    Youngjun Studio
                  </span>
                </span>
              </Link>
              <p className="mt-4 max-w-sm text-foreground-secondary">
                Developer + Storyteller. 코드로 문제를 해결하고, 글과 노트로 기록합니다.
              </p>
              <p className="mt-8 text-sm text-foreground-tertiary">
                다양한 포맷의 기록을 하나의 개인 미디어 포트폴리오로 엮습니다.
              </p>
            </div>

            <div className="md:col-span-2">
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-foreground-tertiary">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-foreground-secondary transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-foreground-tertiary">
                Connect
              </h4>
              <ul className="space-y-3">
                {socialLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-foreground-secondary transition-colors hover:text-foreground"
                    >
                      <link.icon className="h-4 w-4" />
                      {link.label}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-foreground-tertiary">
                Stay Updated
              </h4>
              <p className="mb-4 text-sm text-foreground-secondary">
                새 블로그 글과 프로젝트 업데이트를 메일로 받습니다.
              </p>
              <form className="space-y-3">
                <label className="block">
                  <span className="sr-only">Email address</span>
                  <input
                    type="email"
                    placeholder="Newsletter email"
                    className="w-full rounded-2xl border border-glass-border bg-background/60 px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/20"
                  />
                </label>
                <button type="button" className="btn-primary w-full">
                  Subscribe
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
          <div className="mt-12 flex flex-col gap-4 border-t border-glass-border pt-8 text-sm text-foreground-tertiary md:flex-row md:items-center md:justify-between">
            <p>&copy; {new Date().getFullYear()} Blogfolio. All rights reserved.</p>
            <p>Built with Next.js in Seoul, Korea</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
