import { PlaceholderImage, Reveal } from "@/components/ui";
import { ArrowLink, PRICING_LINKS, PricingContainer, PricingCta, headingClass } from "./shared";

export function PricingFinalCtaSection() {
  return (
    <section className="bg-[#0C2036] py-16 text-white lg:py-24">
      <PricingContainer>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_minmax(0,39%)] lg:gap-[88px]">
          <Reveal>
            <h2 className={`${headingClass} max-w-[620px]`}>
              Choose the HR plan that fits how your organization operates today —
              and how it needs to scale next.
            </h2>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <PricingCta href={PRICING_LINKS.trial} variant="yellow">
                Start 14-Day Growth Trial
              </PricingCta>
              <PricingCta href={PRICING_LINKS.compare} variant="outlineLight">
                Compare Plans
              </PricingCta>
              <ArrowLink href={PRICING_LINKS.sales} className="text-[#7EA2FF]">
                Talk to HR Sales
              </ArrowLink>
            </div>
            <p className="mt-6 text-sm leading-[21px] text-[#8A9BB3]">
              No automatic paid conversion. No hidden plan assumptions. Backend
              entitlements remain authoritative.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <PlaceholderImage
              src="/images/pricing/final-cta-team-applauding.webp"
              alt="Colleagues applauding in a meeting"
              loading="lazy"
              className="mx-auto aspect-[2/1] w-full max-w-[544px] rounded-3xl"
            />
          </Reveal>
        </div>
      </PricingContainer>
    </section>
  );
}
