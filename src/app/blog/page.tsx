import type { Metadata } from "next";
import Link from "next/link";
import { Rss } from "lucide-react";
import { BlogList } from "@/components/blog/blog-list";
import { Container } from "@/components/layout/container";
import { GridBorder } from "@/components/layout/grid-border";
import { SectionHeading } from "@/components/layout/section-heading";
import { getPublishedPosts } from "@/lib/blog";

export function generateMetadata(): Metadata {
  const posts = getPublishedPosts();
  return {
    title: "Blog & Notes",
    description: "Things I learn, build, and think about.",
    alternates: {
      canonical: "/blog",
    },
    robots: {
      index: posts.length > 0,
      follow: true,
    },
  };
}

export default function BlogPage() {
  const posts = getPublishedPosts();

  return (
    <div className="flex flex-1 flex-col">
      <SectionHeading
        id="blog-heading"
        title="Blog & Notes"
        className="mt-0 border-t-0"
        rightContent={
          <Link
            href="/rss.xml"
            className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
          >
            <Rss className="size-3" aria-hidden="true" />
            <span>RSS</span>
          </Link>
        }
      />

      <div className="w-full border-b-[length:var(--border-width)] border-dashed border-border">
        <Container className="p-0 md:p-0">
          <GridBorder className="flex flex-col gap-6 px-[var(--padding-mobile)] py-[var(--padding-desktop)] md:px-[var(--padding-desktop)]">
            <p className="font-sans text-[14px] leading-relaxed text-muted-foreground">
              Things I learn, build, and think about.
            </p>
            <BlogList posts={posts} />
          </GridBorder>
        </Container>
      </div>

      <Container className="flex flex-1 flex-col p-0 md:p-0">
        <GridBorder className="flex-1 px-[var(--padding-mobile)] md:px-[var(--padding-desktop)]" />
      </Container>
    </div>
  );
}
