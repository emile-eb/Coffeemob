import { cn } from "@/lib/utils";
import { Eyebrow } from "./Eyebrow";

type DividerProps = {
  label?: string;
  className?: string;
};

export function Divider({ label, className }: DividerProps) {
  return (
    <div className={cn("flex items-center gap-3 sm:gap-4", className)}>
      {label ? <Eyebrow>{label}</Eyebrow> : null}
      <div className="h-px flex-1 bg-espresso/14" />
    </div>
  );
}
