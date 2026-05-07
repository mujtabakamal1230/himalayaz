import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "outline" | "ghost" | "soft";
  size?: "sm" | "md";
  className?: string;
} & Omit<ComponentPropsWithoutRef<"button">, "className">;

const variants = {
  primary: "border-rich-black bg-night-sky text-canvas-white hover:bg-rich-black",
  outline:
    "border-action-azure bg-transparent text-dark-charcoal hover:border-cofounder-blue hover:text-pitch-black",
  ghost: "border-transparent bg-transparent text-slate-gray hover:text-dark-charcoal",
  soft: "border-cool-gray bg-ash-gray text-dark-charcoal hover:bg-cool-gray",
};

const sizes = {
  sm: "min-h-9 px-12 text-[15px]",
  md: "min-h-10 px-16 text-button-label",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-8 rounded-md border font-medium leading-button-label transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-azure",
    sizes[size],
    variants[variant],
    className,
  );

  if (href) {
    return (
      <Link className={classes} href={href}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
