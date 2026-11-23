import { PageGrid } from "@/components/PageGrid";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen pb-10">
      {/* Skip to main content landmark */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[var(--radius-chip)] focus:bg-hd focus:px-3 focus:py-1.5 focus:font-mono focus:text-xs focus:text-bg"
      >
        Skip to content
      </a>

      <PageGrid />

      <SiteNav />

      <main id="main">{children}</main>

      <SiteFooter />
    </div>
  );
}
