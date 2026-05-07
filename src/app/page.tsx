import { SiteHeader } from "@/components/layout/site-header";
import { CoordinatorSection } from "@/components/sections/coordinator-section";
import { Hero } from "@/components/sections/hero";
import { ProductAutomationSection } from "@/components/sections/product-automation-section";
import { SiteFooter } from "@/components/sections/site-footer";
import { VisionIntro } from "@/components/sections/vision-intro";
import { WritingTeaser } from "@/components/sections/writing-teaser";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <VisionIntro />
        <CoordinatorSection />
        <ProductAutomationSection />
        <WritingTeaser />
      </main>
      <SiteFooter />
    </>
  );
}
