import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/container";
import { GridBorder } from "@/components/layout/grid-border";
import { SectionHeading } from "@/components/layout/section-heading";
import { ContactForm } from "@/components/sections/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Dipesh Sojitra.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="flex flex-1 flex-col">
      <SectionHeading
        id="contact-heading"
        title="Contact"
        className="mt-0 border-t-0"
        rightContent={
          <Link
            href="/"
            className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3" aria-hidden="true" />
            <span>Back home</span>
          </Link>
        }
      />

      <div className="w-full border-b-[length:var(--border-width)] border-dashed border-border">
        <Container className="p-0 md:p-0">
          <GridBorder className="flex flex-col gap-6 p-[var(--padding-desktop)]">
            <p className="font-sans text-[14px] leading-relaxed text-muted-foreground">
              Have a project in mind, a question, or just want to say hello? Fill
              out the form below and it will go straight to my inbox.
            </p>
            <ContactForm />
          </GridBorder>
        </Container>
      </div>

      <Container className="flex flex-1 flex-col p-0 md:p-0">
        <GridBorder className="flex-1 px-[var(--padding-mobile)] md:px-[var(--padding-desktop)]" />
      </Container>
    </div>
  );
}
