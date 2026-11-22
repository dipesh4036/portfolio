import { cn } from "@/lib/utils";

export function HatchDivider({ className }: { className?: string }) {
  return (
    <div
      className={cn("hatch my-6 h-[18px] w-full", className)}
      aria-hidden="true"
    />
  );
}
