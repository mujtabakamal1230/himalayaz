import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { writingHighlights } from "@/lib/content";

export function WritingTeaser() {
  return (
    <section className="bg-off-white py-96" id="writing">
      <Container>
        <div className="grid gap-26 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="font-af text-caption font-semibold uppercase leading-caption text-cofounder-blue">
              Writing
            </p>
            <h2 className="mt-12 max-w-[720px] font-ppmondwest text-[36px] leading-[1.1] text-charcoal sm:text-[46px] lg:text-[54px]">
              Our perspective on agentic infrastructure and modern company design.
            </h2>
          </div>
          <Button href="#privacy" variant="outline">
            Browse archive
            <ArrowUpRight size={16} strokeWidth={1.8} />
          </Button>
        </div>
        <div className="mt-30 grid gap-14 md:grid-cols-3">
          {writingHighlights.map((item) => (
            <article
              className="group rounded-xl border border-cool-gray bg-canvas-white p-18 shadow-sm-2 transition-transform duration-300 hover:-translate-y-2"
              key={item.title}
            >
              <h3 className="font-af text-subheading font-semibold leading-subheading text-charcoal">
                {item.title}
              </h3>
              <p className="mt-10 font-af text-base leading-7 text-medium-gray">{item.excerpt}</p>
              <a
                className="mt-18 inline-flex items-center gap-8 font-af text-[15px] font-semibold leading-6 text-dark-charcoal"
                href="#privacy"
              >
                {item.linkLabel}
                <ArrowUpRight
                  className="transition-transform duration-300 group-hover:translate-x-2"
                  size={15}
                  strokeWidth={1.8}
                />
              </a>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
