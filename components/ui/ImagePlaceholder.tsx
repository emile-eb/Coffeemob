import { cn } from "@/lib/utils";

type ImagePlaceholderProps = {
  label: string;
  ratio?: "hero" | "portrait" | "product" | "landscape" | "square" | "map";
  caption?: string;
  dark?: boolean;
  className?: string;
};

const ratioClasses = {
  hero: "aspect-[16/11]",
  portrait: "aspect-[4/5]",
  product: "aspect-[3/4]",
  landscape: "aspect-[16/10]",
  square: "aspect-square",
  map: "aspect-[16/9]"
};

export function ImagePlaceholder({
  label,
  ratio = "landscape",
  caption,
  dark,
  className
}: ImagePlaceholderProps) {
  return (
    <figure className={cn("space-y-3", className)}>
      <div
        aria-label={label}
        className={cn(
          "relative overflow-hidden rounded-[0.7rem] bg-cream sm:rounded-[0.6rem]",
          ratioClasses[ratio],
          dark ? "bg-night-blue text-paper" : "bg-cream text-espresso"
        )}
      >
        <div
          className={cn(
            "absolute inset-0",
            dark
              ? "bg-[linear-gradient(135deg,rgba(245,242,236,0.04)_25%,transparent_25%,transparent_50%,rgba(245,242,236,0.04)_50%,rgba(245,242,236,0.04)_75%,transparent_75%,transparent)] bg-[length:24px_24px]"
              : "bg-[linear-gradient(135deg,rgba(10,10,10,0.045)_25%,transparent_25%,transparent_50%,rgba(10,10,10,0.045)_50%,rgba(10,10,10,0.045)_75%,transparent_75%,transparent)] bg-[length:24px_24px]"
          )}
        />
        <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
          <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] opacity-70">
            Photography placeholder
          </span>
          <p className="max-w-[18rem] text-sm leading-6 opacity-80">{label}</p>
        </div>
      </div>
      {caption ? <figcaption className="text-[0.9rem] leading-6 text-charcoal/62">{caption}</figcaption> : null}
    </figure>
  );
}
