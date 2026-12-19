import { AboutStatementSection } from "@/components/AboutStatementSection";
import { CtaSection } from "@/components/CtaSection";
import { DeepFeaturesSection } from "@/components/DeepFeaturesSection";
import { FaqSection } from "@/components/FaqSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { FooterSection } from "@/components/FooterSection";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { Navbar } from "@/components/Navbar";
import { PromoVideoSection } from "@/components/PromoVideoSection";
import { ScreenMarqueeSection } from "@/components/ScreenMarqueeSection";
import { StatsMatrixSection } from "@/components/StatsMatrixSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { WalkMarqueeSection } from "@/components/WalkMarqueeSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-black px-3 text-foreground">
      <Navbar />
      <main>
        {/* 1. Hook & Waitlist Capture */}
        <HeroSection />
        {/* 2. Brand Story & Positioning */}
        <AboutStatementSection />
        {/* 9. Quantified Impact & Social Proof */}
        <StatsMatrixSection />
        {/* 3. Product Film */}
        <PromoVideoSection />
        {/* 4. Core Capabilities Overview */}
        <FeaturesSection />
        {/* 5. Deep Feature Walkthrough */}
        <DeepFeaturesSection />
        {/* 6. Interactive Screen Showcase */}
        <ScreenMarqueeSection />
        {/* 7. 3-Step Onboarding */}
        <HowItWorksSection />
        {/* 8. Community Walk Atmosphere */}
        {/* <WalkMarqueeSection /> */}

        {/* <TestimonialsSection /> */}
        {/* 10. Objection Handling */}
        <FaqSection />
        {/* 11. Final Conversion */}
        <CtaSection />
      </main>
      <FooterSection />
    </div>
  );
}
