"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/content/site";
import { Mascot } from "./Mascot";
import { Note } from "./Note";
import { Row } from "./ui/Row";
import { Chip } from "./ui/Chip";

export function SiteFooter() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <footer>
      <Row
        left={
          isHome ? (
            <Note
              n="08"
              title="Tiny friend"
              text="Pixel mascot resting on the edge."
              side="left"
              targetY="50%"
            />
          ) : undefined
        }
      >
        <div className="relative pt-8 pb-4">
          {/* Mascot standing on the footer's top rule in the left gutter from lg */}
          <div className="absolute -top-[57px] left-0 hidden lg:block">
            <Mascot />
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {/* Column 1: Navigate */}
            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[.08em] text-dim">
                Navigate
              </p>
              <ul className="space-y-2 font-mono text-xs">
                <li>
                  <Link href="/" className="text-fg hover:text-hd">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/#about" className="text-fg hover:text-hd">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/#projects" className="text-fg hover:text-hd">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-fg hover:text-hd">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/#contact" className="text-fg hover:text-hd">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Connect */}
            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[.08em] text-dim">
                Connect
              </p>
              <ul className="flex flex-wrap gap-2">
                {siteConfig.links.map((link) => (
                  <li key={link.name}>
                    <Chip href={link.href} variant="outline" rel="me">
                      {link.name} ↗
                    </Chip>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Copyright & Anonymous counter note */}
          <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-line pt-4 sm:flex-row sm:items-center font-mono text-xs text-dim">
            <span>© 2026 {siteConfig.name}</span>
            <span>Anonymous visit counter. No IP stored.</span>
          </div>
        </div>
      </Row>
    </footer>
  );
}
