import type { Metadata } from "next";
import {
  PricingHeroSection,
  ChoosePlanSection,
  PlanAssurancesSection,
  PlanSelectorSection,
  ComparePlansSection,
  GrowthTrialSection,
  ChangePlansSection,
  OutsidePlanSection,
  WorkforceTrustSection,
  EnterpriseScopeSection,
  PricingFaqSection,
  PricingFinalCtaSection,
} from "@/components/pricing";

export const metadata: Metadata = {
  title: "Plans & Pricing | Zoiko HR",
  description:
    "One HR platform for your people, processes, and growth. Explore the plan that fits your workforce, organizational structure, and locations — today and as you scale.",
};

export default function PricingPage() {
  return (
    <>
      <PricingHeroSection />
      <ChoosePlanSection />
      <PlanAssurancesSection />
      <PlanSelectorSection />
      <ComparePlansSection />
      <GrowthTrialSection />
      <ChangePlansSection />
      <OutsidePlanSection />
      <WorkforceTrustSection />
      <EnterpriseScopeSection />
      <PricingFaqSection />
      <PricingFinalCtaSection />
    </>
  );
}
