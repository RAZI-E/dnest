import { SiteShell } from "@/components/site-shell";
import { HomeMotionOrchestrator } from "@/components/motion/scroll-orchestrator";
import { BrandStory } from "@/components/sections/brand-story";
import { ChocolateDays } from "@/components/sections/chocolate-days";
import { CorporateGifting } from "@/components/sections/corporate-gifting";
import { FinalCta } from "@/components/sections/final-cta";
import { GiftingBanner } from "@/components/sections/gifting-banner";
import { Hero } from "@/components/sections/hero";
import { SensoryIntro } from "@/components/sections/sensory-intro";
import { ShopCategories } from "@/components/sections/shop-categories";
import { SocialCommunity } from "@/components/sections/social-community";
import { SocialProof } from "@/components/sections/social-proof";
import { WhyDnest } from "@/components/sections/why-dnest";

export default function Home() {
  return (
    <SiteShell>
      <HomeMotionOrchestrator>
        <Hero />
        <SensoryIntro />
        <ShopCategories />
        <ChocolateDays />
        <BrandStory />
        <WhyDnest />
        <GiftingBanner />
        <CorporateGifting />
        <SocialProof />
        <SocialCommunity />
        <FinalCta />
      </HomeMotionOrchestrator>
    </SiteShell>
  );
}
