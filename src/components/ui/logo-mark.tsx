import { cn } from "@/lib/utils";

type LogoMarkProps = {
  className?: string;
  tone?: "light" | "dark";
};

export function LogoMark({ className, tone = "dark" }: LogoMarkProps) {
  const dark = tone === "dark";

  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex h-[34px] w-[34px] items-center justify-center overflow-hidden rounded-lg border",
        dark
          ? "border-white/20 bg-gradient-to-br from-white/20 to-white/5"
          : "border-cool-gray bg-gradient-to-br from-canvas-white to-ash-gray",
        className,
      )}
    >
      <span
        className={cn(
          "absolute inset-x-6 bottom-10 h-[1.5px]",
          dark ? "bg-canvas-white/90" : "bg-charcoal",
        )}
      />
      <span
        className={cn(
          "absolute left-16 top-11 h-[1.5px] w-10",
          dark ? "bg-canvas-white/90" : "bg-charcoal",
        )}
      />
      <span
        className={cn(
          "absolute right-16 top-11 h-[1.5px] w-10",
          dark ? "bg-canvas-white/90" : "bg-charcoal",
        )}
      />
      <span
        className={cn(
          "absolute left-1/2 top-7 h-10 w-[1.5px] -translate-x-1/2",
          dark ? "bg-canvas-white/90" : "bg-charcoal",
        )}
      />
    </span>
  );
}
