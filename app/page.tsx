import { Compatibility } from "@/components/landing/Compatibility";
import { Faq } from "@/components/landing/Faq";
import { FinalCta } from "@/components/landing/FinalCta";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { MorningSection } from "@/components/landing/MorningSection";
import { Pricing } from "@/components/landing/Pricing";
import { SceneCarousel } from "@/components/landing/SceneCarousel";
import { StickyCta } from "@/components/landing/StickyCta";

export default function LandingPage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <SceneCarousel />
      <Compatibility />
      <MorningSection />
      <Pricing />
      <Faq />
      <FinalCta />
      <StickyCta />
    </>
  );
}
