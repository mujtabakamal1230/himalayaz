import { AtSign, Globe, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { careersIntro, footerLinks } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-night-sky pb-40 pt-96 text-canvas-white" id="careers">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(65,161,207,0.28),transparent_36%),linear-gradient(180deg,rgba(31,31,41,0.95),rgba(31,31,41,1))]" />
      <Container className="relative z-10">
        <div className="grid gap-28 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="font-af text-caption font-semibold uppercase leading-caption text-canvas-white/66">
              Careers
            </p>
            <h2 className="mt-12 max-w-[760px] font-ppmondwest text-[36px] leading-[1.08] text-canvas-white sm:text-[46px] lg:text-[56px]">
              We are building the operating partner for ambitious companies.
            </h2>
            <p className="mt-16 max-w-[58ch] font-af text-base leading-7 text-canvas-white/72">
              {careersIntro}
            </p>
          </div>
          <Button className="border-action-azure bg-canvas-white text-night-sky hover:bg-off-white" href="mailto:jobs@himalayaz.com">
            jobs@himalayaz.com
          </Button>
        </div>
        <div className="mt-40 grid gap-20 border-t border-white/16 pt-26 lg:grid-cols-[1fr_auto_auto] lg:items-center">
          <form className="flex w-full max-w-[420px] gap-8" id="privacy">
            <label className="sr-only" htmlFor="newsletter-email">
              Email
            </label>
            <input
              className="h-40 flex-1 rounded-md border border-white/20 bg-white/10 px-12 font-af text-[15px] text-canvas-white placeholder:text-canvas-white/52 focus:border-action-azure focus:outline-none"
              id="newsletter-email"
              name="newsletter-email"
              placeholder="Email for updates"
              type="email"
            />
            <Button size="sm" type="submit" variant="soft">
              <Send size={14} strokeWidth={1.8} />
            </Button>
          </form>
          <nav aria-label="Footer links" className="flex flex-wrap gap-10">
            {footerLinks.map((item) => (
              <a
                className="font-af text-[15px] text-canvas-white/76 transition-colors hover:text-canvas-white"
                href={item.href}
                key={item.label}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-8">
            <a
              aria-label="LinkedIn"
              className="inline-flex h-[36px] w-[36px] items-center justify-center rounded-lg border border-white/20 bg-white/10 text-canvas-white/76 transition-colors hover:text-canvas-white"
              href="#privacy"
            >
              <Globe size={16} />
            </a>
            <a
              aria-label="X"
              className="inline-flex h-[36px] w-[36px] items-center justify-center rounded-lg border border-white/20 bg-white/10 text-canvas-white/76 transition-colors hover:text-canvas-white"
              href="#privacy"
            >
              <AtSign size={16} />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
