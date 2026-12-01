import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { GridBorder } from "@/components/layout/grid-border";
import { SectionHeading } from "@/components/layout/section-heading";
import { SectionSpacer } from "@/components/layout/section-spacer";
import { formatPostDate, getPublishedPosts } from "@/lib/blog";

export function LatestWriting() {
  const posts = getPublishedPosts().slice(0, 3);

  if (posts.length === 0) {
    return null;
  }

  return (
    <>
      <section aria-labelledby="latest-writing-heading" className="w-full">
        <SectionHeading
          id="latest-writing-heading"
          title="Latest Writing"
          rightContent={
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
            >
              <span>View All Articles</span>
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </Link>
          }
        />

        <div className="w-full border-b-[length:var(--border-width)] border-dashed border-border">
          <Container className="p-0 md:p-0">
            <GridBorder className="divide-y divide-dashed divide-border px-[var(--padding-mobile)] md:px-[var(--padding-desktop)]">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col gap-1.5 py-5 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-serif text-[20px] font-normal leading-snug text-foreground group-hover:underline group-hover:decoration-border group-hover:underline-offset-4">
                      {post.title}
                    </h3>
                    <ArrowUpRight
                      className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-[1px] group-hover:-translate-y-[1px] group-hover:text-foreground motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </div>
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
            </GridBorder>
          </Container>
        </div>
      </section>
      <SectionSpacer />
    </>
  );
}
