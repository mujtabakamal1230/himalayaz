"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { navItems } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { LogoMark } from "@/components/ui/logo-mark";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-16 z-50">
      <Container>
        <nav
          aria-label="Primary navigation"
          className={cn(
            "mx-auto flex max-w-[980px] items-center justify-between gap-12 rounded-xl border px-12 py-8 shadow-sm transition-colors duration-300",
            isScrolled
              ? "border-white/20 bg-canvas-white/88 backdrop-blur-md"
              : "border-white/40 bg-ash-gray/30 backdrop-blur-md",
          )}
        >
          <Link href="#hero" className="inline-flex items-center gap-8 rounded-lg px-4 py-4">
            <LogoMark tone={isScrolled ? "dark" : "light"} />
            <span
              className={cn(
                "font-af text-base font-semibold",
                isScrolled ? "text-dark-charcoal" : "text-canvas-white",
              )}
            >
              Himalayaz
            </span>
          </Link>
          <div className="hidden items-center gap-4 lg:flex">
            {navItems.map((item) => (
              <Link
                className={cn(
                  "rounded-lg px-12 py-8 font-af text-base leading-none transition-colors",
                  isScrolled
                    ? "text-slate-gray hover:bg-ash-gray hover:text-dark-charcoal"
                    : "text-canvas-white/92 hover:bg-white/12 hover:text-canvas-white",
                )}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-8">
            <Button
              className={cn(
                isScrolled ? "" : "border-white/40 text-canvas-white hover:border-canvas-white",
              )}
              href="#platform"
              size="sm"
              variant="outline"
            >
              Get Himalayaz
            </Button>
            <button
              aria-expanded={isOpen}
              aria-label="Toggle menu"
              className={cn(
                "inline-flex h-[34px] w-[34px] items-center justify-center rounded-lg border transition-colors lg:hidden",
                isScrolled
                  ? "border-cool-gray bg-canvas-white text-dark-charcoal"
                  : "border-white/35 bg-white/10 text-canvas-white",
              )}
              onClick={() => setIsOpen((prev) => !prev)}
              type="button"
            >
              {isOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </nav>
      </Container>
      {isOpen ? (
        <div className="mt-8 lg:hidden">
          <Container>
            <div className="rounded-2xl border border-cool-gray bg-canvas-white p-20 shadow-subtle-2">
              <div className="grid gap-8">
                {navItems.map((item) => (
                  <Link
                    className="rounded-lg bg-ash-gray px-14 py-12 font-af text-subheading font-medium text-dark-charcoal transition-colors hover:bg-cool-gray"
                    href={item.href}
                    key={item.href}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <Button className="mt-16 w-full" href="#careers" variant="primary">
                Join the Team
              </Button>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
