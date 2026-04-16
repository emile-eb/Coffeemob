import { BlueFeatureSection } from "@/components/sections/BlueFeatureSection";
import { EspressoSection } from "@/components/sections/EspressoSection";
import { FeaturedBeansSection } from "@/components/sections/FeaturedBeansSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ReviewTickerSection } from "@/components/sections/ReviewTickerSection";
import { SpaceSection } from "@/components/sections/SpaceSection";
import { VisitStrip } from "@/components/sections/VisitStrip";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ReviewTickerSection />
      <EspressoSection />
      <FeaturedBeansSection />
      <SpaceSection />
      <BlueFeatureSection />
      <VisitStrip />
    </>
  );
}
