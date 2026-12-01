import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, PenLine } from "lucide-react";
import { Container } from "@/components/layout/container";
import { GridBorder } from "@/components/layout/grid-border";
import { SectionHeading } from "@/components/layout/section-heading";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on software engineering, design systems, and AI.",
  alternates: {
    canonical: "/blog",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function BlogPage() {
  return (
    <div className="flex flex-1 flex-col">
      <SectionHeading
        id="blog-heading"
        title="Blog"
        className="mt-0 border-t-0"
        rightContent={
          <span className="font-mono text-[11px] text-muted-foreground">
            Coming soon
          </span>
        }
      />

      <div className="w-full border-b-[length:var(--border-width)] border-dashed border-border">
        <Container className="p-0 md:p-0">
          <GridBorder className="flex min-h-[260px] flex-col items-center justify-center gap-3 px-[var(--padding-mobile)] py-12 text-center md:px-[var(--padding-desktop)]">
            <PenLine
              className="size-6 text-muted-foreground"
              aria-hidden="true"
            />
            <h2 className="font-serif text-[26px] font-normal text-foreground">
              Writing in progress.
            </h2>
            <p className="max-w-md font-sans text-[14px] text-muted-foreground">
              Notes on software engineering, design engineering, AI, and
              creative development will live here soon.
            </p>
            <Link
              href="/"
              className="mt-2 inline-flex h-9 items-center gap-1.5 rounded-[6px] border border-border bg-foreground px-4 font-sans text-[13px] font-medium text-background transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </GridBorder>
        </Container>
      </div>

      <Container className="flex flex-1 flex-col p-0 md:p-0">
        <GridBorder className="flex-1 px-[var(--padding-mobile)] md:px-[var(--padding-desktop)]" />
      </Container>
    </div>
  );
}
