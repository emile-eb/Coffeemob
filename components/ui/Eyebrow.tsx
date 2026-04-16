import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

export function Eyebrow({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn(
        "text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-charcoal/56 sm:text-[0.76rem] sm:tracking-eyebrow",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}
