import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { InteractiveMascot } from "@/components/hero/interactive-mascot";
import { Container } from "@/components/layout/container";
import { GridBorder } from "@/components/layout/grid-border";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col">
      <Container className="flex flex-1 flex-col p-0 md:p-0">
        <GridBorder className="flex flex-1 flex-col items-center justify-center gap-4 px-[var(--padding-mobile)] py-16 text-center md:px-[var(--padding-desktop)]">
          <InteractiveMascot />

          <p className="font-serif text-[72px] font-normal leading-none tracking-tight text-foreground sm:text-[96px]">
            404
          </p>

          <div className="flex flex-col gap-1.5">
            <h1 className="font-serif text-[28px] font-normal leading-tight text-foreground">
              Lost in the web?
            </h1>
            <p className="font-sans text-[14px] text-muted-foreground">
              Looks like this page wandered off.
            </p>
          </div>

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
  );
}
