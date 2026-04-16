import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type InfoItemProps = {
  icon?: ReactNode;
  title: string;
  body: string;
  inverted?: boolean;
  className?: string;
  iconClassName?: string;
};

export function InfoItem({ icon, title, body, inverted, className, iconClassName }: InfoItemProps) {
  return (
    <div className={cn("flex items-start gap-4", className)}>
      {icon ? (
        <div
          className={cn(
            "mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.35rem] border text-[0.95rem]",
            inverted
              ? "border-paper/16 bg-paper/8 text-paper/88"
              : "border-espresso/12 bg-paper text-mob-red",
            iconClassName
          )}
        >
          {icon}
        </div>
      ) : null}
      <div className="space-y-1.5">
        <p className={inverted ? "text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-paper/64" : "text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-charcoal/52"}>
          {title}
        </p>
        <p className={inverted ? "text-[0.98rem] leading-6 text-paper/84" : "text-[0.98rem] leading-6 text-charcoal/76"}>
          {body}
        </p>
      </div>
    </div>
  );
}
