import { cn } from "@/lib/utils";

export function SectionLabel({
  children,
  className,
  id,
  as: Component = "h2",
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  as?: "h2" | "p" | "span" | "h3";
}) {
  return (
    <Component
      id={id}
      className={cn(
        "mb-3 border-t border-hd pt-2 font-mono text-[11px] uppercase tracking-[.08em] text-dim",
        className
      )}
    >
      {children}
    </Component>
  );
}
