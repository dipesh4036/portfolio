import { experiences, education } from "@/content/experience";
import { SectionHeading } from "./ui/SectionHeading";
import { Row } from "./ui/Row";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-h">
      <Row>
        <SectionHeading id="experience-h">Experience</SectionHeading>

        <div className="mt-8 space-y-4">
          {experiences.map((exp) => (
            <details
              key={exp.company}
              open={exp.defaultOpen}
              className="group rounded-[var(--radius-card)] border border-line bg-box p-4"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  {/* 44px monogram box */}
                  <div className="grid h-11 w-11 flex-none place-items-center rounded-[var(--radius-chip)] border border-line bg-bg font-mono text-sm font-bold text-hd">
                    {exp.monogram}
                  </div>

                  <div>
                    <h3 className="font-sans font-semibold text-hd">
                      {exp.company}
                    </h3>
                    <p className="font-mono text-xs text-dim">
                      {exp.role} · {exp.period}
                    </p>
                  </div>
                </div>

                {/* Chevron */}
                <span className="font-mono text-xs text-dim transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none">
                  ▼
                </span>
              </summary>

              <div className="mt-4 border-t border-line pt-4 pl-15">
                <p className="font-sans text-sm text-dim leading-relaxed">
                  {exp.description}
                </p>
                {exp.details && (
                  <ul className="mt-2 list-disc space-y-1 pl-4 font-sans text-xs text-dim">
                    {exp.details.map((detail, idx) => (
                      <li key={idx}>{detail}</li>
                    ))}
                  </ul>
                )}
              </div>
            </details>
          ))}

          {/* Education Line */}
          <div className="flex items-center gap-4 rounded-[var(--radius-card)] border border-dashed border-line p-4">
            <div className="grid h-11 w-11 flex-none place-items-center rounded-[var(--radius-chip)] border border-line bg-box font-mono text-xs font-bold text-dim">
              EDU
            </div>
            <div>
              <p className="font-sans font-medium text-hd">{education.degree}</p>
              <p className="font-mono text-xs text-dim">
                {education.institution} ({education.period})
              </p>
            </div>
          </div>
        </div>
      </Row>
    </section>
  );
}
