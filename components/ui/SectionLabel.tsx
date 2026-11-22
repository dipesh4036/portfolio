import { cn } from "@/lib/utils";

export function SectionLabel({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <p
      id={id}
      className={cn(
        "mb-3 border-t border-hd pt-2 font-mono text-[11px] uppercase tracking-[.08em] text-dim",
        className
      )}
    >
      {children}
    </p>
  );
}
