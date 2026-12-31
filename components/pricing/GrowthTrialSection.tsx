import { PlaceholderImage, Reveal } from "@/components/ui";
import { PRICING_LINKS, PricingContainer, PricingCta, headingClass } from "./shared";

const HIGHLIGHTS = ["14 days", "No credit card", "No auto-conversion", "Sample data by default"];

const INCLUDES = [
  { term: "Duration", text: "14 calendar days from workspace activation. One standard evaluation per organization." },
  { term: "Your employee data", text: "Sample organization by default. Real data only after privacy and terms controls and an explicit admin action." },
  { term: "Integrations", text: "Production connections are off by default; sandbox or read-only where supported." },
  { term: "When it ends", text: "Conversion, export and closure stay available. No surprise billing." },
];

const STEPS = [
  { title: "Choose a plan and billing interval", text: "Essentials, Growth or Scale. Enterprise moves to an Order Form." },
  { title: "Review the impact", text: "If the plan is lower than your evaluation, you see which configuration needs changing or stays read-only." },
  { title: "Confirm the exact terms", text: "Price, minimum, billing interval, effective date and terms version." },
  { title: "Paid access begins", text: "Only after billing succeeds. Your evaluation then closes as converted." },
];

export function GrowthTrialSection() {
  return (
    <section className="bg-[#102A43] py-16 text-white lg:py-24">
      <PricingContainer>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-[88px]">
          <Reveal>
            <h2 className={headingClass}>Explore Growth for 14 days.</h2>
            <p className="mt-3 text-[17px] leading-[27px] text-[#C9D6EB]">
              Test multi-entity people operations, workflows, performance and
              reporting before you buy.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-[#E5F7F3] px-3.5 py-1.5 text-sm font-semibold leading-5 text-[#0B6B5B]"
                >
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <PricingCta href={PRICING_LINKS.trial} variant="yellow">
                Start 14-Day Growth Trial
              </PricingCta>
              <PricingCta href={PRICING_LINKS.choosePlan} variant="outlineLight">
                Choose Growth
              </PricingCta>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <PlaceholderImage
              src="/images/pricing/growth-trial-presentation.webp"
              alt="A team lead presenting workforce charts to colleagues"
              loading="lazy"
              className="aspect-[652/367] w-full rounded-3xl"
            />
          </Reveal>
        </div>

        <div className="mt-14 grid gap-12 border-t border-[#274058] pt-14 lg:mt-[68px] lg:grid-cols-2 lg:gap-[88px]">
          <Reveal amount={0.1}>
            <h3 className="text-[22px] font-semibold tracking-[-0.01em]">
              What the evaluation includes
            </h3>
            <dl className="mt-3 divide-y divide-[#274F78]">
              {INCLUDES.map(({ term, text }) => (
                <div key={term} className="grid gap-1 py-4 text-[15px] leading-[23px] sm:grid-cols-[160px_1fr] sm:gap-5">
                  <dt className="font-semibold">{term}</dt>
                  <dd className="text-[#C9D6EB]">{text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal amount={0.1} delay={0.08}>
            <h3 className="text-[22px] font-semibold tracking-[-0.01em]">
              Moving to a paid plan is your decision
            </h3>
            <ol className="mt-7 space-y-[22px]">
              {STEPS.map(({ title, text }, i) => (
                <li key={title} className="flex gap-[18px]">
                  <span
                    aria-hidden
                    className="flex h-[34px] w-[34px] flex-none items-center justify-center rounded-lg border border-[#254669] bg-[#16385A] text-[15px] font-semibold"
                  >
                    {i + 1}
                  </span>
                  <div className="text-[15px] leading-[23px]">
                    <p className="text-base font-semibold">{title}</p>
                    <p className="text-[#C9D6EB]">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </PricingContainer>
    </section>
  );
}
