import * as React from "react";
import { Container } from "@/components/layout/container";
import { GridBorder } from "@/components/layout/grid-border";
import { SectionHeading } from "@/components/layout/section-heading";
import { GitHubActivityCalendar } from "@/components/sections/github-activity-calendar";
import { fetchGitHubActivity } from "@/lib/github";

interface GitHubActivityProps {
  username?: string;
}

export function GitHubActivitySkeleton() {
  return (
    <section aria-label="GitHub Activity loading" className="w-full">
      <SectionHeading
        title="GitHub Activity"
        rightContent={
          <span className="font-mono text-[11px] text-muted-foreground">
            @dipesh4036
          </span>
        }
      />
      <div className="w-full border-b-[length:var(--border-width)] border-dashed border-border">
        <Container className="p-0 md:p-0">
          <GridBorder className="flex flex-col gap-4 p-[var(--padding-desktop)]">
            <div className="h-4 w-56 animate-pulse rounded bg-muted motion-reduce:animate-none" />
            <div className="h-[116px] w-full animate-pulse rounded bg-muted/60 motion-reduce:animate-none" />
            <div className="h-3 w-40 animate-pulse rounded bg-muted motion-reduce:animate-none" />
          </GridBorder>
        </Container>
      </div>
    </section>
  );
}

export async function GitHubActivity({
  username = "dipesh4036",
}: GitHubActivityProps) {
  const result = await fetchGitHubActivity(username);

  return (
    <section aria-labelledby="github-activity-heading" className="w-full">
      <SectionHeading
        id="github-activity-heading"
        title="GitHub Activity"
        rightContent={
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
          >
            @{username}
          </a>
        }
      />

      <div className="w-full border-b-[length:var(--border-width)] border-dashed border-border">
        <Container className="p-0 md:p-0">
          <GridBorder className="p-[var(--padding-desktop)]">
            {result.ok ? (
              <GitHubActivityCalendar data={result.data} />
            ) : (
              <div
                role="status"
                className="flex min-h-[120px] flex-col items-center justify-center gap-1.5 text-center"
              >
                <p className="font-sans text-[14px] text-foreground">
                  GitHub activity is currently unavailable.
                </p>
                <p className="font-mono text-[12px] text-muted-foreground">
                  {result.error}
                </p>
              </div>
            )}
          </GridBorder>
        </Container>
      </div>
    </section>
  );
}
