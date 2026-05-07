import type { LucideIcon } from "lucide-react";

type FeatureCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export function FeatureCard({ title, description, icon: Icon }: FeatureCardProps) {
  return (
    <article className="rounded-xl bg-off-white p-16 shadow-subtle-2">
      <div className="mb-24 flex size-40 items-center justify-center rounded-lg border border-cool-gray bg-canvas-white text-cofounder-blue">
        <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
      </div>
      <h3 className="font-af text-subheading font-semibold leading-subheading text-charcoal">
        {title}
      </h3>
      <p className="mt-8 font-af text-base leading-6 text-medium-gray">
        {description}
      </p>
    </article>
  );
}
