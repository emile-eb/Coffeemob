"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href?: string;
  variant?: "primary" | "secondary" | "text-link";
  children: ReactNode;
  className?: string;
  withArrow?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const styles = {
  primary:
    "bg-mob-red text-paper hover:bg-mob-black focus-visible:outline-mob-red shadow-[0_10px_20px_rgba(10,10,10,0.16)]",
  secondary:
    "border border-espresso/16 bg-transparent text-espresso hover:border-mob-black hover:bg-mob-black hover:text-paper focus-visible:outline-espresso",
  "text-link":
    "bg-transparent px-0 py-0 text-espresso hover:text-mob-red focus-visible:outline-mob-red"
};

export function Button({
  href,
  variant = "primary",
  children,
  className,
  withArrow,
  ...props
}: ButtonProps) {
  const sharedClassName = cn(
    "inline-flex items-center justify-center gap-2 rounded-[0.35rem] px-5 py-3 text-[0.82rem] font-semibold uppercase tracking-[0.12em] transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-5 sm:py-3",
    variant === "text-link"
      ? "rounded-none px-0 py-0 text-[0.8rem] uppercase tracking-[0.14em]"
      : "",
    styles[variant],
    className
  );

  const content = (
    <>
      {children}
      {withArrow ? <ArrowRight className="h-4 w-4" /> : null}
    </>
  );

  if (href) {
    return (
      <Link className={sharedClassName} href={href}>
        {content}
      </Link>
    );
  }

  return (
    <button className={sharedClassName} {...props}>
      {content}
    </button>
  );
}
