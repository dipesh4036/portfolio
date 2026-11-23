import { projects } from "@/content/projects";
import { ProjectPreview } from "./ProjectPreview";
import { SectionHeading } from "./ui/SectionHeading";
import { Row } from "./ui/Row";
import { Chip } from "./ui/Chip";
import { Note } from "./Note";
import { ReplayTarget } from "./ReplayTarget";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-h">
      <Row
        left={
          <Note
            n="06"
            title="Peek inside"
            text="Featured personal projects and apps."
            side="left"
            targetY="40px"
          />
        }
      >
        <SectionHeading id="projects-h">Projects</SectionHeading>

        <ReplayTarget id="06" className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => {
            const isFeatured = project.featured;

            return (
              <article
                key={project.slug}
                className={`flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-box p-4 transition-colors hover:border-hd ${
                  isFeatured ? "md:col-span-2" : ""
                }`}
              >
                {/* 16:10 Preview */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-chip)] border border-line bg-bg">
                  <ProjectPreview type={project.previewType} />
                </div>

                {/* Details */}
                <div className="mt-4 flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-xl font-normal text-hd">
                      {project.title}
                    </h3>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-dim">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                    {/* Stack chips */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-[var(--radius-chip)] border border-line px-2 py-0.5 font-mono text-[10px] text-dim"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex items-center gap-2">
                      {project.codeUrl && (
                        <Chip href={project.codeUrl} variant="outline" className="text-xs">
                          Code ↗
                        </Chip>
                      )}
                      {project.liveUrl && (
                        <Chip href={project.liveUrl} variant="filled" className="text-xs">
                          Live ↗
                        </Chip>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </ReplayTarget>
      </Row>
    </section>
  );
}
