import * as React from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { siGithub, siX } from "simple-icons";
import { Container } from "@/components/layout/container";
import { GridBorder } from "@/components/layout/grid-border";

interface SocialLinkItem {
  label: string;
  href: string;
  external: boolean;
  icon: "github" | "x" | "linkedin" | "email";
}

const SOCIAL_LINKS: readonly SocialLinkItem[] = [
  {
    label: "GitHub",
    href: "https://github.com/dipesh4036",
    external: true,
    icon: "github",
  },
  {
    label: "X",
    href: "https://x.com/sojitra_di97768",
    external: true,
    icon: "x",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/dipesh-sojitra/",
    external: true,
    icon: "linkedin",
  },
  {
    label: "Email",
    href: "mailto:dipeshpatel4036@gmail.com",
    external: false,
    icon: "email",
  },
];

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function SocialIcon({ icon }: { icon: SocialLinkItem["icon"] }) {
  if (icon === "github") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="size-3.5 shrink-0"
      >
        <path d={siGithub.path} />
      </svg>
    );
  }
  if (icon === "x") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="size-3.5 shrink-0"
      >
        <path d={siX.path} />
      </svg>
    );
  }
  if (icon === "linkedin") {
    return <LinkedInIcon className="size-3.5 shrink-0" />;
  }
  return <Mail className="size-3.5 shrink-0" aria-hidden="true" />;
}

export function SocialLinks() {
  return (
    <section
      aria-label="Social links"
      className="w-full border-b-[length:var(--border-width)] border-dashed border-border"
    >
      <Container className="p-0 md:p-0">
        <GridBorder className="flex flex-wrap items-center gap-[10px] px-[var(--padding-mobile)] py-[var(--padding-desktop)] md:px-[var(--padding-desktop)]">
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className="group inline-flex h-[34px] items-center gap-[8px] rounded-[6px] border border-border bg-background px-[12px] font-mono text-[12px] text-foreground transition-colors duration-150 hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <SocialIcon icon={item.icon} />
              <span>{item.label}</span>
              <ArrowUpRight
                className="size-3 text-muted-foreground transition-transform duration-150 group-hover:translate-x-[1px] group-hover:-translate-y-[1px] group-hover:text-foreground motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                aria-hidden="true"
              />
            </a>
          ))}
        </GridBorder>
      </Container>
    </section>
  );
}
