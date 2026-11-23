import Link from "next/link";
import { cn } from "@/lib/utils";

type ChipProps = {
  variant?: "outline" | "filled";
  href?: string;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onFocus?: () => void;
  children: React.ReactNode;
  className?: string;
  rel?: string;
  target?: string;
  "aria-label"?: string;
  type?: "button" | "submit" | "reset";
};

export function Chip({
  variant = "outline",
  href,
  onClick,
  onMouseEnter,
  onFocus,
  children,
  className,
  rel,
  target,
  "aria-label": ariaLabel,
  type = "button",
}: ChipProps) {
  const baseStyles = cn(
    "inline-flex min-h-10 items-center justify-center rounded-[var(--radius-chip)] px-3 py-1.5 font-mono text-xs transition-colors",
    variant === "outline"
      ? "border border-line-strong text-hd hover:bg-hd hover:text-bg"
      : "bg-hd text-bg hover:opacity-90",
    className
  );

  if (href) {
    const isExternal = href.startsWith("http://") || href.startsWith("https://") || href.startsWith("mailto:");

    if (isExternal) {
      const isHttp = href.startsWith("http://") || href.startsWith("https://");
      const computedRel = rel
        ? rel
        : isHttp
        ? "noopener noreferrer"
        : undefined;

      return (
        <a
          href={href}
          target={target || (isHttp ? "_blank" : undefined)}
          rel={computedRel}
          aria-label={ariaLabel}
          onMouseEnter={onMouseEnter}
          onFocus={onFocus}
          className={baseStyles}
        >
          {children}
        </a>
      );
    }

    return (
      <Link
        href={href}
        rel={rel}
        target={target}
        aria-label={ariaLabel}
        onMouseEnter={onMouseEnter}
        onFocus={onFocus}
        className={baseStyles}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onFocus={onFocus}
      aria-label={ariaLabel}
      className={baseStyles}
    >
      {children}
    </button>
  );
}
