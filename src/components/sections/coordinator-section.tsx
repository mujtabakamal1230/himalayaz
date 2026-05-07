import { Sparkles } from "lucide-react";

import { Container } from "@/components/ui/container";
import { coordinatorTracks, systemsPillars, visualMotif } from "@/lib/content";

export function CoordinatorSection() {
  return (
    <section className="bg-off-white py-96" id="systems">
      <Container>
        <div className="grid gap-32 lg:grid-cols-[1fr_1fr]">
          <div className="lg:sticky lg:top-128 lg:self-start">
            <p className="font-af text-caption font-semibold uppercase leading-caption text-cofounder-blue">
              Coordination Layer
            </p>
            <h2 className="mt-12 max-w-[640px] font-ppmondwest text-[36px] leading-[1.1] text-charcoal sm:text-[46px] lg:text-[54px]">
              Specialized agents are useful. Coordinated systems are transformative.
            </h2>
            <p className="mt-18 max-w-[560px] font-af text-base leading-7 text-medium-gray">
              Himalayaz connects domain-specific agents to one operating context so teams
              stop spending their week translating updates between disconnected tools.
            </p>
            <ul className="mt-20 grid gap-10">
              {systemsPillars.map((pillar, idx) => (
                <li
                  className="text-animate flex items-center gap-10 rounded-lg border border-cool-gray bg-canvas-white px-14 py-12"
                  key={pillar}
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <span className="inline-flex h-[26px] w-[26px] items-center justify-center rounded-full bg-off-white text-cofounder-blue">
                    <Sparkles size={14} strokeWidth={1.8} />
                  </span>
                  <span className="font-af text-[15px] font-medium leading-6 text-dark-charcoal">
                    {pillar}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-14">
            {coordinatorTracks.map((track, idx) => (
              <article
                className="text-animate rounded-2xl border border-cool-gray bg-canvas-white p-18 shadow-sm-2"
                key={track.title}
                style={{ animationDelay: `${(idx + systemsPillars.length) * 0.1}s` }}
              >
                <div className="flex items-start justify-between gap-16">
                  <div>
                    <h3 className="font-af text-subheading font-semibold leading-subheading text-charcoal">
                      {track.title}
                    </h3>
                    <p className="mt-10 max-w-[44ch] font-af text-base leading-7 text-medium-gray">
                      {track.description}
                    </p>
                  </div>
                  <span className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-cool-gray bg-ash-gray text-cofounder-blue">
                    <track.icon size={18} strokeWidth={1.8} />
                  </span>
                </div>
              </article>
            ))}
            <article className="overflow-hidden rounded-3xl border border-cool-gray bg-gradient-to-br from-night-sky to-rich-black p-22 text-canvas-white shadow-subtle-3">
              <p className="font-af text-caption font-semibold uppercase leading-caption text-canvas-white/68">
                {visualMotif.orbit}
              </p>
              <h3 className="mt-10 font-ppmondwest text-[30px] leading-[1.1]">
                {visualMotif.center}
              </h3>
              <div className="mt-18 grid grid-cols-2 gap-12">
                <div className="rounded-xl border border-white/20 bg-white/10 p-14">
                  <p className="font-af text-caption leading-caption text-canvas-white/66">
                    {visualMotif.frame}
                  </p>
                </div>
                <div className="rounded-xl border border-white/20 bg-[linear-gradient(135deg,rgba(0,129,192,0.38),rgba(65,161,207,0.18))] p-14">
                  <p className="font-af text-caption leading-caption text-canvas-white/74">
                    {visualMotif.accent}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </Container>
    </section>
  );
}
