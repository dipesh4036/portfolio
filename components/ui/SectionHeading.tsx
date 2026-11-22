import { cn } from "@/lib/utils";

export function SectionHeading({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <h2
      id={id}
      className={cn(
        "border-t border-hd pt-2.5 font-serif text-[30px] leading-[1.1] text-hd text-balance",
        className
      )}
    >
      {children}
    </h2>
  );
}
