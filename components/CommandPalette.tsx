"use client";

import React, { useEffect, useState } from "react";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { siteConfig } from "@/content/site";

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  const runCommand = (command: () => void) => {
    onOpenChange(false);
    command();
  };

  const copyEmail = () => {
    const email = siteConfig.links.find((l) => l.name === "Email")?.href.replace("mailto:", "") || "dipeshsojitra11@gmail.com";
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-24 backdrop-blur-xs bg-bg/80"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-[var(--radius-card)] border border-line-strong bg-box shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Command
          className="w-full font-mono text-sm"
          loop
        >
          <div className="flex items-center border-b border-line px-3">
            <span className="text-dim mr-2">⌘</span>
            <Command.Input
              autoFocus
              placeholder="Type a command or search..."
              className="w-full bg-transparent py-3 text-hd placeholder:text-dim font-mono text-xs focus:ring-0 border-none"
            />
          </div>

          <Command.List className="max-h-72 overflow-y-auto p-2">
            <Command.Empty className="py-6 text-center text-xs text-dim">
              No results found.
            </Command.Empty>

            <Command.Group heading="Pages" className="text-[11px] font-mono text-dim uppercase tracking-wider px-2 py-1.5">
              <Command.Item
                onSelect={() => runCommand(() => router.push("/"))}
                className="flex cursor-pointer items-center rounded-[var(--radius-chip)] px-2 py-1.5 text-xs text-fg hover:bg-hd hover:text-bg"
              >
                Home
              </Command.Item>
              <Command.Item
                onSelect={() => runCommand(() => router.push("/#about"))}
                className="flex cursor-pointer items-center rounded-[var(--radius-chip)] px-2 py-1.5 text-xs text-fg hover:bg-hd hover:text-bg"
              >
                About
              </Command.Item>
              <Command.Item
                onSelect={() => runCommand(() => router.push("/#projects"))}
                className="flex cursor-pointer items-center rounded-[var(--radius-chip)] px-2 py-1.5 text-xs text-fg hover:bg-hd hover:text-bg"
              >
                Projects
              </Command.Item>
              <Command.Item
                onSelect={() => runCommand(() => router.push("/blog"))}
                className="flex cursor-pointer items-center rounded-[var(--radius-chip)] px-2 py-1.5 text-xs text-fg hover:bg-hd hover:text-bg"
              >
                Blog
              </Command.Item>
              <Command.Item
                onSelect={() => runCommand(() => router.push("/#contact"))}
                className="flex cursor-pointer items-center rounded-[var(--radius-chip)] px-2 py-1.5 text-xs text-fg hover:bg-hd hover:text-bg"
              >
                Contact
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Actions" className="mt-2 text-[11px] font-mono text-dim uppercase tracking-wider px-2 py-1.5">
              <Command.Item
                onSelect={() => runCommand(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))}
                className="flex cursor-pointer items-center justify-between rounded-[var(--radius-chip)] px-2 py-1.5 text-xs text-fg hover:bg-hd hover:text-bg"
              >
                <span>Toggle theme</span>
                <span className="text-dim text-[10px]">{resolvedTheme === "dark" ? "Light" : "Dark"}</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runCommand(copyEmail)}
                className="flex cursor-pointer items-center justify-between rounded-[var(--radius-chip)] px-2 py-1.5 text-xs text-fg hover:bg-hd hover:text-bg"
              >
                <span>Copy email</span>
                {copied && <span className="text-acc text-[10px]">Copied!</span>}
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Links" className="mt-2 text-[11px] font-mono text-dim uppercase tracking-wider px-2 py-1.5">
              {siteConfig.links.map((link) => (
                <Command.Item
                  key={link.name}
                  onSelect={() => runCommand(() => window.open(link.href, "_blank", "noopener,noreferrer"))}
                  className="flex cursor-pointer items-center justify-between rounded-[var(--radius-chip)] px-2 py-1.5 text-xs text-fg hover:bg-hd hover:text-bg"
                >
                  <span>{link.name}</span>
                  <span className="text-dim text-[10px]">↗</span>
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
