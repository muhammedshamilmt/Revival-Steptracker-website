import type { Metadata } from "next";
import { CtaSection } from "@/components/CtaSection";
import { ComparisonSection } from "@/components/features/ComparisonSection";
import { FeatureDeepDiveGrid } from "@/components/features/FeatureDeepDiveGrid";
import { FeaturesBentoSection } from "@/components/features/FeaturesBentoSection";
import { FeaturesHero } from "@/components/features/FeaturesHero";
import { FooterSection } from "@/components/FooterSection";
import { Navbar } from "@/components/Navbar";
import { ScreenMarqueeSection } from "@/components/ScreenMarqueeSection";

export const metadata: Metadata = {
  title: "Features — RevivalStep",
  description:
    "Explore RevivalStep features: private prayer coverage maps, daily Bible verses, church-led walk events, moderated prayer requests, and how RevivalStep compares to other apps.",
};

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-black px-3 text-foreground">
      <Navbar />
      <main>
        <FeaturesHero />
        <FeaturesBentoSection />
        <FeatureDeepDiveGrid />
        <ScreenMarqueeSection />
        <ComparisonSection />
        <CtaSection />
      </main>
      <FooterSection />
    </div>
  );
}
