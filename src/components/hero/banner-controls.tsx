"use client";

import * as React from "react";
import { Tooltip } from "@base-ui/react/tooltip";
import { ArrowLeftRight, Volume2, VolumeX } from "lucide-react";
import { useUISound } from "@/components/sound/sound-provider";
import { cn } from "@/lib/utils";

export type AvatarMode = "mascot" | "badge";

interface BannerControlsProps {
  avatarMode: AvatarMode;
  onToggleAvatar: () => void;
  className?: string;
}

function ControlTooltip({
  label,
  children,
}: {
  label: string;
  children: React.ReactElement;
}) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger render={children} />
      <Tooltip.Portal>
        <Tooltip.Positioner side="bottom" sideOffset={6} className="z-50">
          <Tooltip.Popup className="border border-border bg-background px-2 py-1 font-sans text-xs text-foreground">
            {label}
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

const iconButtonClass =
  "inline-flex size-8 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors duration-150 hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring";

export function BannerControls({
  avatarMode,
  onToggleAvatar,
  className,
}: BannerControlsProps) {
  const { isMuted, toggleMute, playClick } = useUISound();

  const avatarLabel =
    avatarMode === "mascot"
      ? "Switch to typography badge"
      : "Switch to interactive mascot";

  const soundLabel = isMuted
    ? "Enable UI sound effects"
    : "Disable UI sound effects";

  const handleAvatarClick = () => {
    playClick();
    onToggleAvatar();
  };

  return (
    <Tooltip.Provider delay={200}>
      <div className={cn("flex shrink-0 items-center gap-[10px]", className)}>
        <ControlTooltip label={avatarLabel}>
          <button
            type="button"
            onClick={handleAvatarClick}
            aria-label={avatarLabel}
            aria-pressed={avatarMode === "badge"}
            className={iconButtonClass}
          >
            <ArrowLeftRight className="size-4" aria-hidden="true" />
          </button>
        </ControlTooltip>

        <ControlTooltip label={soundLabel}>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={soundLabel}
            aria-pressed={!isMuted}
            className={iconButtonClass}
          >
            {isMuted ? (
              <VolumeX className="size-4" aria-hidden="true" />
            ) : (
              <Volume2 className="size-4" aria-hidden="true" />
            )}
          </button>
        </ControlTooltip>
      </div>
    </Tooltip.Provider>
  );
}
