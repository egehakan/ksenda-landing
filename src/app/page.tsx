import { SiteNav } from "@/components/sections/site-nav";
import { Hero } from "@/components/sections/hero";
import { ProofStrip } from "@/components/sections/proof-strip";
import { HowItWorks } from "@/components/sections/how-it-works";
import { FeaturePersonalized } from "@/components/sections/feature-personalized";
import { FeatureFollowUps } from "@/components/sections/feature-followups";
import { FeatureTracking } from "@/components/sections/feature-tracking";
import { Automation } from "@/components/sections/automation";
import { Comparison } from "@/components/sections/comparison";
import { Pricing } from "@/components/sections/pricing";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { SiteFooter } from "@/components/sections/site-footer";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <ProofStrip />
        <HowItWorks />
        <FeaturePersonalized />
        <FeatureFollowUps />
        <FeatureTracking />
        <Automation />
        <Comparison />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
