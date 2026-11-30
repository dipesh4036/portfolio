import * as React from "react";
import { Container } from "@/components/layout/container";
import { GridBorder } from "@/components/layout/grid-border";
import { SectionHeading } from "@/components/layout/section-heading";

export function AboutSection() {
  return (
    <section aria-labelledby="about-heading" className="w-full">
      <SectionHeading id="about-heading" title="About" />

      <div className="w-full border-b-[length:var(--border-width)] border-dashed border-border">
        <Container className="p-0 md:p-0">
          <GridBorder className="p-[var(--padding-desktop)]">
            <ul className="list-disc space-y-[12px] pl-4 font-sans text-[15px] font-normal leading-[24px] text-foreground marker:text-muted-foreground">
              <li>
                I&apos;m a <strong className="font-semibold">Software Engineer</strong> who loves building cool things for the web.
              </li>
              <li>
                I enjoy turning ideas into simple, functional, and beautiful digital experiences.
              </li>
              <li>
                Currently exploring design engineering, AI, and creative development. Always curious, always building.
              </li>
            </ul>
          </GridBorder>
        </Container>
      </div>
    </section>
  );
}
