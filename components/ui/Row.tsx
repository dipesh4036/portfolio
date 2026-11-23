import { cn } from "@/lib/utils";

export function Row({
  left,
  right,
  children,
  border = true,
  className,
}: {
  left?: React.ReactNode;
  right?: React.ReactNode;
  children: React.ReactNode;
  border?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative w-full",
        border && "border-b border-dashed border-line",
        className
      )}
    >
      {/* 4px dots where horizontal rule meets vertical edge lines */}
      {border && (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 mx-auto w-full max-w-[var(--col-w)]"
          aria-hidden="true"
        >
          <span className="absolute -bottom-[2px] -left-[2px] h-1 w-1 rounded-full bg-dim" />
          <span className="absolute -bottom-[2px] -right-[2px] h-1 w-1 rounded-full bg-dim" />
        </div>
      )}

      {/* Centered column wrapper of width --col-w */}
      <div className="relative mx-auto w-full max-w-[var(--col-w)]">
        {/* Left note: absolute child of this column wrapper */}
        {left}

        {/* Content column */}
        <div className="p-5 sm:p-6">{children}</div>

        {/* Right note: absolute child of this column wrapper */}
        {right}
      </div>
    </div>
  );
}
