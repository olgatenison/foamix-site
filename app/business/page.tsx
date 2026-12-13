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
  businessApproach,
  businessFAQ,
  businessSolving,
} from "../data/business";
import HowToChoosePpu from "../components/HowToChoosePpu";
import { businessHowToChoosePpu } from "../data/business";
import InsulationComparison from "../components/InsulationComparison";
import HowWeWork from "../components/HowWeWork";
import StatsSection from "../components/Stats";
import Approach from "../components/Approach";
import FAQ from "../components/FAQ";
import ContactBusiness from "../components/ContactBusiness";
import Solving from "../components/Solving";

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
      <Solving {...businessSolving} />
      <Approach {...businessApproach} />
      <FAQ {...businessFAQ} />
      <ContactBusiness />
    </div>
  );
}
