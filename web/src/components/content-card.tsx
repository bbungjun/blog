"use client";

import type { Route } from "next";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";

interface ContentCardProps {
  href: Route;
  title: string;
  summary?: string;
  meta?: string;
  tags?: string[];
  type?: "default" | "blog" | "project";
  featured?: boolean;
  image?: string;
}

export function ContentCard({
  href,
  title,
  summary,
  meta,
  tags = [],
  type = "default",
  featured = false,
  image,
}: ContentCardProps) {
  return (
    <Link href={href} className="group block">
      <motion.article
        whileHover={{ y: -8 }}
        transition={{ duration: 0.2 }}
        className={`relative h-full overflow-hidden rounded-2xl border border-glass-border bg-background-secondary transition-all duration-300 group-hover:border-accent/30 group-hover:shadow-lg group-hover:shadow-accent/5 ${
          featured ? "md:col-span-2 md:row-span-2" : ""
        }`}
      >
        {/* Image/Video Thumbnail */}
        {(type === "blog" || image) && (
          <div className="relative aspect-video w-full overflow-hidden bg-background-tertiary">
            {image ? (
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url(${image})` }}
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-accent/20 to-accent-secondary/20">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-background/80 backdrop-blur transition-transform duration-300 group-hover:scale-110">
                  <Play className="h-6 w-6 text-foreground" fill="currentColor" />
                </div>
              </div>
            )}

            {/* Meta badge for blog cards */}
            {type === "blog" && (
              <div className="absolute bottom-3 right-3 rounded-md bg-background/80 px-2 py-1 text-xs font-medium backdrop-blur">
                12:34
              </div>
            )}
          </div>
        )}

        {/* Content */}
        <div className="p-5">
          {/* Meta */}
          {meta && (
            <p className="mb-2 text-xs font-medium text-foreground-tertiary">
              {meta}
            </p>
          )}

          {/* Title */}
          <h3 className="mb-2 text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-accent">
            {title}
          </h3>

          {/* Summary */}
          {summary && (
            <p className="mb-4 line-clamp-2 text-sm text-foreground-secondary">
              {summary}
            </p>
          )}

          {/* Tags */}
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-glass px-2.5 py-1 text-xs font-medium text-foreground-secondary"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Arrow indicator */}
          <div className="absolute bottom-5 right-5 flex h-8 w-8 items-center justify-center rounded-full bg-glass opacity-0 transition-all duration-300 group-hover:opacity-100">
            <ArrowUpRight className="h-4 w-4 text-foreground" />
          </div>
        </div>

        {/* Gradient overlay on hover */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-accent/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </motion.article>
    </Link>
  );
}

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  span?: "1" | "2";
}

export function BentoCard({ children, className = "", span = "1" }: BentoCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={`group relative overflow-hidden rounded-2xl border border-glass-border bg-background-secondary p-6 transition-all duration-300 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 ${
        span === "2" ? "md:col-span-2" : ""
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}
