"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Post } from "@/lib/blog";

export function BlogListClient({ posts }: { posts: Post[] }) {
  const [selectedTag, setSelectedTag] = useState<string>("All");

  const allTags = ["All", ...Array.from(new Set(posts.flatMap((p) => p.frontmatter.tags)))];

  const filteredPosts =
    selectedTag === "All"
      ? posts
      : posts.filter((p) => p.frontmatter.tags.includes(selectedTag));

  return (
    <div className="mt-8 space-y-8">
      {/* Tag filters */}
      <div className="flex flex-wrap gap-2">
        {allTags.map((tag) => {
          const isSelected = selectedTag === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              className={`inline-flex min-h-10 items-center justify-center rounded-[var(--radius-chip)] px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                isSelected
                  ? "bg-hd text-bg"
                  : "border border-line-strong text-hd hover:bg-hd hover:text-bg"
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      {/* Posts List */}
      {filteredPosts.length > 0 ? (
        <div className="divide-y divide-line">
          {filteredPosts.map((post) => (
            <article key={post.slug} className="group relative flex flex-col gap-4 py-6 sm:flex-row sm:items-center">
              {/* Cover (140x90) */}
              <div className="relative h-[90px] w-[140px] flex-none overflow-hidden rounded-[var(--radius-chip)] border border-line bg-box">
                {post.frontmatter.cover ? (
                  <Image
                    src={post.frontmatter.cover}
                    alt={post.frontmatter.coverAlt || post.frontmatter.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center bg-box font-serif text-2xl text-dim">
                    {post.frontmatter.title.charAt(0)}
                  </div>
                )}
              </div>

              {/* Text content */}
              <div className="flex-1 min-w-0">
                <h3 className="font-serif text-xl text-hd group-hover:text-acc transition-colors">
                  <Link href={`/blog/${post.slug}`} className="focus:outline-hidden">
                    <span className="absolute inset-0" aria-hidden="true" />
                    {post.frontmatter.title}
                  </Link>
                </h3>
                <div className="mt-1 flex items-center gap-3 font-mono text-xs text-dim">
                  <time dateTime={post.frontmatter.date}>{post.frontmatter.date}</time>
                  <span>·</span>
                  <span>{post.readingTime}</span>
                  {post.frontmatter.tags[0] && (
                    <>
                      <span>·</span>
                      <span className="rounded-[var(--radius-chip)] border border-line px-1.5 py-0.5 text-[10px]">
                        {post.frontmatter.tags[0]}
                      </span>
                    </>
                  )}
                </div>
                <p className="mt-2 font-sans text-sm text-dim line-clamp-2 leading-relaxed">
                  {post.frontmatter.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="py-12 text-center font-mono text-sm text-dim">No posts yet.</p>
      )}
    </div>
  );
}
