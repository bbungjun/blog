"use client";

import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { ThemeToggle } from "./theme-toggle";

const navItems = [
  { href: "/blog", label: "Blog" },
  { href: "/resume", label: "Resume" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/notes", label: "Notes" },
  { href: "/admin/blog", label: "Manage" },
] satisfies { href: Route; label: string }[];

export function AppHeader() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "glass-strong border-b border-glass-border/80 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <motion.div
        className="absolute inset-x-0 top-0 h-px origin-left bg-[linear-gradient(90deg,var(--accent),var(--accent-secondary),#EC4899)]"
        style={{ scaleX }}
      />
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5">
        <Link href="/" className="group flex items-center gap-3">
          <motion.span
            className="flex h-10 w-10 items-center justify-center rounded-2xl border border-glass-border bg-glass text-sm font-semibold text-foreground"
            whileHover={{ scale: 1.04, rotate: -4 }}
          >
            YJ
          </motion.span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold uppercase tracking-[0.28em] text-foreground-secondary">
              Blogfolio
            </span>
            <span className="mt-1 text-base font-semibold text-foreground">
              Youngjun Studio
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-foreground"
                    : "text-foreground-secondary hover:text-foreground"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute inset-0 -z-10 rounded-full bg-glass"
                    transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <Link
            href="mailto:hello@example.com"
            className="hidden rounded-full border border-glass-border bg-glass px-4 py-2 text-sm font-medium text-foreground transition-all hover:bg-background-tertiary md:inline-flex"
          >
            Contact
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-glass backdrop-blur md:hidden"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="glass-strong absolute left-0 right-0 top-full border-b border-glass-border md:hidden"
        >
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
            {navItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-glass text-foreground"
                      : "text-foreground-secondary hover:bg-glass hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="mailto:hello@example.com"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-2 rounded-full bg-accent px-4 py-3 text-center text-sm font-medium text-white"
            >
              Contact
            </Link>
          </nav>
        </motion.div>
      )}
    </header>
  );
}
