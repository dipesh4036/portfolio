import * as React from "react";
import { ArrowUpRight, Hammer } from "lucide-react";
import { Container } from "@/components/layout/container";
import { GridBorder } from "@/components/layout/grid-border";
import { SectionHeading } from "@/components/layout/section-heading";
import { PROJECTS, type ProjectItem } from "@/data/projects";

interface ProjectsSectionProps {
  projects?: readonly ProjectItem[];
}

export function ProjectsSection({
  projects = PROJECTS,
}: ProjectsSectionProps) {
  const hasProjects = projects.length > 0;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="w-full scroll-mt-[var(--navbar-height)]"
    >
      <SectionHeading
        id="projects-heading"
        title="Projects"
        rightContent={
          <span className="font-mono text-[11px] text-muted-foreground">
            Work in progress
          </span>
        }
      />

      <div className="w-full border-b-[length:var(--border-width)] border-dashed border-border">
        <Container className="p-0 md:p-0">
          <GridBorder className="px-[var(--padding-mobile)] pt-[var(--heading-content-gap)] pb-[32px] md:px-[var(--padding-desktop)]">
            {hasProjects ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {projects.map((project) => (
                  <article
                    key={project.id}
                    data-cursor="view"
                    className="flex flex-col justify-between gap-3 rounded-[6px] border border-border p-4"
                  >
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-serif text-[20px] font-normal text-foreground">
                          {project.title}
                        </h3>
                        {project.href && (
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.title}`}
                            className="text-muted-foreground transition-colors hover:text-foreground"
                          >
                            <ArrowUpRight className="size-4" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                      <p className="font-sans text-[14px] leading-relaxed text-muted-foreground">
                        {project.description}
                      </p>
                    </div>

                    {project.tech.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-[4px] border border-border px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <div className="flex min-h-[200px] flex-col items-center justify-center gap-[8px] text-center">
                <Hammer
                  className="size-[28px] text-muted-foreground"
                  aria-hidden="true"
                />
                <h3 className="font-serif text-[24px] font-normal text-foreground">
                  Something cool is in the works.
                </h3>
                <p className="font-sans text-[14px] text-foreground">
                  Experimenting, building, and refining.
                </p>
                <p className="font-sans text-[12px] text-muted-foreground">
                  Good things take time.
                </p>
              </div>
            )}
          </GridBorder>
        </Container>
      </div>
    </section>
  );
}
