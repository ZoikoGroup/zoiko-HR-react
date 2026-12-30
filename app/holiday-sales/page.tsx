import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import {
  HolidayHeader,
  HolidayHeroSection,
  HolidayFeaturesSection,
  HolidayPlansSection,
  HolidayPricingSection,
  HolidayComparisonSection,
  HolidayHowItWorksSection,
  HolidayMathsSection,
  HolidayCampaignDatesSection,
  HolidayQuoteCtaSection,
  HolidayFooter,
} from "@/components/holiday-sales";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Holiday Sales | Zoiko HR",
  description:
    "Christmas 2026 / New Year 2027 seasonal offer on eligible Zoiko HR Core and Advanced subscriptions. Choose 30% off the first 6 months or a 15% first-year annual credit.",
};

export default function HolidaySalesPage() {
  return (
    <div
      className={`${plusJakartaSans.variable} overflow-x-clip bg-white text-[#122238]`}
      style={{
        fontFamily: "var(--font-jakarta), sans-serif",
        ["--font-manrope" as string]: "var(--font-jakarta)",
        ["--font-plex-sans" as string]: "var(--font-jakarta)",
      }}
    >
      <HolidayHeader />
      <HolidayHeroSection />
      <HolidayFeaturesSection />
      <HolidayPlansSection />
      <HolidayPricingSection />
      <HolidayComparisonSection />
      <HolidayHowItWorksSection />
      <HolidayMathsSection />
      <HolidayCampaignDatesSection />
      <HolidayQuoteCtaSection />
      <HolidayFooter />
    </div>
  );
}
