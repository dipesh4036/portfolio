"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/layout/container";
import { GridBorder } from "@/components/layout/grid-border";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Project", href: "/#projects" },
  { label: "Exp.", href: "/exp" },
  { label: "Blog", href: "/blog" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [openPathname, setOpenPathname] = React.useState<string | null>(null);
  const mobileMenuOpen = openPathname === pathname;

  React.useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPathname(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const isRouteActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b-[length:var(--border-width)] border-dashed border-border bg-background">
      <Container className="p-0 md:p-0">
        <GridBorder className="flex h-[var(--navbar-height)] items-center justify-between px-[var(--padding-mobile)] md:px-[var(--padding-desktop)]">
          <Link
            href="/"
            className="font-serif text-[30px] font-normal leading-[36px] tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            Dipesh
          </Link>

          <div className="flex items-center gap-[20px]">
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-[20px] sm:flex"
            >
              {NAV_LINKS.map((item) => {
                const active = isRouteActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "font-sans text-[14px] font-semibold leading-[20px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                      active
                        ? "text-foreground underline decoration-foreground decoration-[1.5px] underline-offset-[6px]"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-1">
              <ThemeToggle />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() =>
                  setOpenPathname((prev) => (prev === pathname ? null : pathname))
                }
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation"
                aria-label={
                  mobileMenuOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
                }
                className="size-8 rounded-full border-0 text-foreground hover:bg-muted/60 focus-visible:ring-1 focus-visible:ring-ring sm:hidden"
              >
                {mobileMenuOpen ? (
                  <X className="size-[18px]" aria-hidden="true" />
                ) : (
                  <Menu className="size-[18px]" aria-hidden="true" />
                )}
              </Button>
            </div>
          </div>
        </GridBorder>
      </Container>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="w-full border-t-[length:var(--border-width)] border-dashed border-border bg-background sm:hidden"
        >
          <Container className="p-0">
            <GridBorder className="px-[var(--padding-mobile)] py-3">
              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-3"
              >
                {NAV_LINKS.map((item) => {
                  const active = isRouteActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpenPathname(null)}
                      className={cn(
                        "w-fit py-1 font-sans text-[14px] font-semibold leading-[20px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                        active
                          ? "text-foreground underline decoration-foreground decoration-[1.5px] underline-offset-[6px]"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </GridBorder>
          </Container>
        </div>
      )}
    </header>
  );
}
