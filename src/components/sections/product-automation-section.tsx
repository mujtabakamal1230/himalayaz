import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { automationTasks, productCallout } from "@/lib/content";

export function ProductAutomationSection() {
  return (
    <section className="bg-canvas-white py-96">
      <Container>
        <div className="rounded-3xl border border-cool-gray bg-[radial-gradient(circle_at_20%_20%,rgba(0,129,192,0.18),rgba(0,129,192,0.03)_40%,rgba(255,255,255,1)_75%)] p-20 shadow-subtle-2 sm:p-40">
          <div className="grid gap-32 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="font-af text-caption font-semibold uppercase leading-caption text-cofounder-blue">
                {productCallout.eyebrow}
              </p>
              <h2 className="mt-12 max-w-[560px] font-ppmondwest text-[34px] leading-[1.1] text-charcoal sm:text-[44px] lg:text-[50px]">
                {productCallout.title}
              </h2>
              <p className="mt-16 max-w-[52ch] font-af text-base leading-7 text-medium-gray">
                {productCallout.description}
              </p>
              <Button className="mt-24" href="#careers">
                {productCallout.cta}
                <ArrowUpRight size={16} strokeWidth={1.8} />
              </Button>
            </div>
            <div className="grid gap-12">
              {automationTasks.map((task, idx) => (
                <article
                  className="text-animate rounded-xl border border-cool-gray bg-canvas-white p-16 shadow-sm-2"
                  key={task.title}
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="flex gap-12">
                    <span className="mt-2 inline-flex h-32 w-32 shrink-0 items-center justify-center rounded-lg border border-cool-gray bg-ash-gray text-cofounder-blue">
                      <task.icon size={15} strokeWidth={1.8} />
                    </span>
                    <div>
                      <h3 className="font-af text-base font-semibold leading-6 text-charcoal">
                        {task.title}
                      </h3>
                      <p className="mt-6 font-af text-[15px] leading-6 text-medium-gray">
                        {task.note}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
