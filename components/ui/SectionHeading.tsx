import { cn } from "@/lib/utils";
import { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";

type SectionHeadingProps = {
  eyebrow?: ReactNode;
  title: string;
  body?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  className
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-3 sm:space-y-4",
        align === "center" ? "mx-auto max-w-reading text-center" : "max-w-reading",
        className
      )}
    >
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <div className="space-y-3 sm:space-y-4">
        <h2 className="font-display text-[1.95rem] leading-[0.9] tracking-[-0.035em] text-espresso sm:text-[2.9rem] lg:text-[3.5rem]">
          {title}
        </h2>
        {body ? (
          <p className="text-[0.97rem] leading-7 text-charcoal/72 sm:text-[1.06rem] sm:leading-8">
            {body}
          </p>
        ) : null}
      </div>
    </div>
  );
}
