import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Features from "../components/Features";
import PpuTypesBusiness from "../components/PpuTypesBusiness";
import {
  businessMarquee,
  businessHero,
  businessFeatures,
  businessFeaturesTitle,
  businessInsulationComparison,
  businessHowWeWork,
  businessStats,
} from "../data/business";
import HowToChoosePpu from "../components/HowToChoosePpu";
import { businessHowToChoosePpu } from "../data/business";
import InsulationComparison from "../components/InsulationComparison";
import HowWeWork from "../components/HowWeWork";
import StatsSection from "../components/Stats";

export default function Business() {
  return (
    <div>
      <Marquee items={businessMarquee} />
      <Hero {...businessHero} />
      <Features title={businessFeaturesTitle} features={businessFeatures} />
      <PpuTypesBusiness />
      <HowToChoosePpu {...businessHowToChoosePpu} />
      <InsulationComparison {...businessInsulationComparison} />
      <HowWeWork {...businessHowWeWork} />
      <StatsSection stats={businessStats} />
    </div>
  );
}
