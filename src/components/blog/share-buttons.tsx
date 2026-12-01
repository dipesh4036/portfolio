"use client";

import * as React from "react";
import { Check, Link2, Share2 } from "lucide-react";

interface ShareButtonsProps {
  title: string;
  url: string;
}

export function ShareButtons({ title, url }: ShareButtonsProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const shareUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleCopyLink}
        className="inline-flex h-8 items-center gap-1.5 rounded-[6px] border border-border bg-background px-3 font-mono text-[11px] text-foreground transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
      >
        {copied ? (
          <>
            <Check className="size-3.5" aria-hidden="true" />
            <span>Link copied</span>
          </>
        ) : (
          <>
            <Link2 className="size-3.5" aria-hidden="true" />
            <span>Copy link</span>
          </>
        )}
      </button>

      <a
        href={shareUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-8 items-center gap-1.5 rounded-[6px] border border-border bg-background px-3 font-mono text-[11px] text-foreground transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
      >
        <Share2 className="size-3.5" aria-hidden="true" />
        <span>Share on X</span>
      </a>
    </div>
  );
}
