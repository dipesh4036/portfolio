"use client";

import * as React from "react";
import { MapPin } from "lucide-react";
import { Container } from "@/components/layout/container";
import { GridBorder } from "@/components/layout/grid-border";
import { InteractiveMascot } from "@/components/hero/interactive-mascot";
import { TypographyBadge } from "@/components/hero/typography-badge";
import {
  BannerControls,
  type AvatarMode,
} from "@/components/hero/banner-controls";
import { InsightsDialog } from "@/components/hero/insights-dialog";
import { cn } from "@/lib/utils";

export function ProfileSection() {
  const [avatarMode, setAvatarMode] = React.useState<AvatarMode>("mascot");

  const handleToggleAvatar = () => {
    setAvatarMode((prev) => (prev === "mascot" ? "badge" : "mascot"));
  };

  return (
    <section
      aria-label="Profile"
      className="w-full border-b-[length:var(--border-width)] border-dashed border-border"
    >
      <Container className="p-0 md:p-0">
        <GridBorder className="flex flex-wrap items-stretch justify-between gap-4 p-[var(--padding-desktop)]">
          <div className="flex min-w-0 items-center gap-4 sm:gap-5">
            <div className="relative size-[112px] shrink-0">
              <div
                aria-hidden={avatarMode !== "mascot"}
                className={cn(
                  "absolute inset-0 transition-opacity duration-300 ease-in-out motion-reduce:transition-none",
                  avatarMode === "mascot"
                    ? "opacity-100"
                    : "pointer-events-none opacity-0"
                )}
              >
                <InteractiveMascot />
              </div>

              <div
                aria-hidden={avatarMode !== "badge"}
                className={cn(
                  "absolute inset-0 transition-opacity duration-300 ease-in-out motion-reduce:transition-none",
                  avatarMode === "badge"
                    ? "opacity-100"
                    : "pointer-events-none opacity-0"
                )}
              >
                <TypographyBadge />
              </div>
            </div>

            <div className="flex min-w-0 flex-col">
              <h1 className="font-serif text-[36px] font-normal leading-tight text-foreground">
                Dipesh Sojitra
              </h1>
              <p className="font-sans text-[16px] font-semibold leading-snug text-foreground">
                Software Engineer
              </p>
              <p className="mt-0.5 flex items-center gap-1 font-sans text-[12px] font-normal leading-normal text-muted-foreground">
                <MapPin className="size-3 shrink-0" aria-hidden="true" />
                <span>Ahmedabad, India</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end justify-between gap-3 self-stretch">
            <BannerControls
              avatarMode={avatarMode}
              onToggleAvatar={handleToggleAvatar}
            />
            <InsightsDialog />
          </div>
        </GridBorder>
      </Container>
    </section>
  );
}
