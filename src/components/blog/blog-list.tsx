"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Search, X } from "lucide-react";
import {
  BLOG_CATEGORIES,
  formatPostDate,
  type BlogCategory,
  type BlogPostMeta,
} from "@/lib/blog-shared";
import { cn } from "@/lib/utils";

interface BlogListProps {
  posts: readonly BlogPostMeta[];
}

export function BlogList({ posts }: BlogListProps) {
  const [query, setQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] =
    React.useState<BlogCategory>("All");

  const filteredPosts = React.useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      if (!matchesCategory) return false;

      if (!normalizedQuery) return true;

      return (
        post.title.toLowerCase().includes(normalizedQuery) ||
        post.description.toLowerCase().includes(normalizedQuery) ||
        post.category.toLowerCase().includes(normalizedQuery) ||
        post.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [posts, query, selectedCategory]);

  const handleReset = () => {
    setQuery("");
    setSelectedCategory("All");
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Search + Category Filters */}
      <div className="flex flex-col gap-3">
        <div className="relative flex items-center">
          <Search
            className="pointer-events-none absolute left-3 size-3.5 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles by title, topic, or tag..."
            aria-label="Search articles"
            className="h-9 w-full rounded-[6px] border border-border bg-background pr-8 pl-9 font-sans text-[13px] text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 inline-flex size-5 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Filter articles by category"
          className="flex w-full items-center gap-1 overflow-x-auto rounded-[6px] border border-border bg-muted/40 p-[4px]"
        >
          {BLOG_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "inline-flex shrink-0 items-center rounded-[6px] px-2.5 py-1.5 font-sans text-[12px] font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring motion-reduce:transition-none",
                  isActive
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Article List or Empty States */}
      {posts.length === 0 ? (
        <div className="flex min-h-[220px] flex-col items-center justify-center gap-2 rounded-[6px] border border-dashed border-border px-4 py-10 text-center">
          <BookOpen
            className="size-6 text-muted-foreground"
            aria-hidden="true"
          />
          <h2 className="font-serif text-[22px] font-normal text-foreground">
            No published articles yet.
          </h2>
          <p className="max-w-md font-sans text-[13px] text-muted-foreground">
            Writing is currently in draft. Check back soon for notes on
            software engineering, design systems, and AI.
          </p>
        </div>
      ) : filteredPosts.length === 0 ? (
        <div className="flex min-h-[180px] flex-col items-center justify-center gap-2 rounded-[6px] border border-dashed border-border px-4 py-8 text-center">
          <p className="font-serif text-[20px] font-normal text-foreground">
            No matching articles found.
          </p>
          <p className="font-sans text-[13px] text-muted-foreground">
            Try clearing your search query or switching categories.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-1 inline-flex h-8 items-center rounded-[6px] border border-border bg-background px-3 font-mono text-[11px] text-foreground transition-colors hover:bg-muted/50"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="divide-y divide-dashed divide-border border-y border-dashed border-border">
          {filteredPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col gap-2 py-5 transition-colors first:pt-4 last:pb-4 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <div className="flex items-start justify-between gap-4">
                <h2 className="font-serif text-[22px] font-normal leading-snug text-foreground group-hover:underline group-hover:decoration-border group-hover:underline-offset-4">
                  {post.title}
                </h2>
                <ArrowUpRight
                  className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-[1px] group-hover:-translate-y-[1px] group-hover:text-foreground motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </div>

              {post.description && (
                <p className="font-sans text-[14px] leading-relaxed text-muted-foreground">
                  {post.description}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-muted-foreground">
                <span className="rounded-[4px] border border-border px-1.5 py-0.5 text-foreground">
                  {post.category}
                </span>
                <time dateTime={post.publishedAt}>
                  {formatPostDate(post.publishedAt)}
                </time>
                <span aria-hidden="true">·</span>
                <span>{post.readingTime}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
