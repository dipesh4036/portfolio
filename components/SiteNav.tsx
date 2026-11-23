"use client";

import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Chip } from "./ui/Chip";
import { ThemeToggle } from "./ThemeToggle";
import { Note } from "./Note";
import { Row } from "./ui/Row";
import { CommandPalette } from "./CommandPalette";

export function SiteNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [cmdOpen, setCmdOpen] = useState(false);
  const [isMac, setIsMac] = useState(true);

  useEffect(() => {
    setIsMac(/(Mac|iPhone|iPod|iPad)/i.test(navigator.userAgent));
  }, []);

  const navLinks = [
    { name: "About", href: isHome ? "#about" : "/#about" },
    { name: "Projects", href: isHome ? "#projects" : "/#projects" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: isHome ? "#contact" : "/#contact" },
  ];

  return (
    <header>
      <Row
        right={
          isHome ? (
            <Note
              n="01"
              title="Light switch"
              text="Tap to flip black and white."
              side="right"
              textPlacement="below"
              targetY="50%"
            />
          ) : undefined
        }
      >
        <nav className="flex items-center justify-between" aria-label="Main">
          <Link href="/" className="font-serif text-2xl text-hd hover:opacity-80">
            dipesh.
          </Link>

          {/* Desktop Nav */}
          <div className="hidden sm:flex items-center gap-2">
            {navLinks.map((link) => (
              <Chip key={link.name} href={link.href} variant="outline">
                {link.name}
              </Chip>
            ))}

            <Chip
              variant="outline"
              onClick={() => setCmdOpen(true)}
              aria-label="Open command palette"
              className="text-dim hover:text-hd"
            >
              {isMac ? "⌘K" : "Ctrl K"}
            </Chip>

            <ThemeToggle />
          </div>

          {/* Mobile Nav: accessible <details> menu chip below sm */}
          <div className="flex sm:hidden items-center gap-2">
            <details className="relative group">
              <summary className="inline-flex min-h-10 cursor-pointer list-none items-center justify-center rounded-[var(--radius-chip)] border border-line-strong px-3 py-1.5 font-mono text-xs text-hd hover:bg-hd hover:text-bg">
                Menu
              </summary>
              <div className="absolute right-0 top-full mt-2 z-40 w-44 flex flex-col gap-1 rounded-[var(--radius-card)] border border-line-strong bg-box p-2 shadow-lg">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="block rounded-[var(--radius-chip)] px-3 py-2 font-mono text-xs text-fg hover:bg-hd hover:text-bg"
                  >
                    {link.name}
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={() => setCmdOpen(true)}
                  className="w-full text-left rounded-[var(--radius-chip)] px-3 py-2 font-mono text-xs text-fg hover:bg-hd hover:text-bg"
                >
                  Search ({isMac ? "⌘K" : "Ctrl K"})
                </button>
              </div>
            </details>

            <ThemeToggle />
          </div>
        </nav>
      </Row>

      <CommandPalette open={cmdOpen} onOpenChange={setCmdOpen} />
    </header>
  );
}
