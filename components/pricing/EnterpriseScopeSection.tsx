import { PlaceholderImage, Reveal } from "@/components/ui";
import { ArrowLink, CheckIcon, PRICING_LINKS, PricingContainer, PricingCta, headingClass } from "./shared";

const SCOPE = [
  "Workforce size, legal-entity footprint and operating geography",
  "Identity: SSO, SCIM, multiple IdPs, access policies and provisioning",
  "Custom integrations, APIs and data exchange architecture",
  "Sandbox / configuration promotion and release governance",
  "Data migration and implementation complexity",
  "Support SLA, named service governance and escalation model",
  "Retention/residency requirements where supported by production capability",
  "Security, privacy, DPA and procurement requirements",
];

export function EnterpriseScopeSection() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <PricingContainer>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_minmax(0,39%)] lg:gap-[88px]">
          <Reveal>
            <h2 className={`${headingClass} text-[#102A43]`}>
              Enterprise pricing starts with your scope.
            </h2>
            <p className="mt-3 text-[17px] leading-[27px] text-[#42526B]">
              Tell us what your contract needs to cover, and we will shape the
              Order Form around it.
            </p>
            <ul className="mt-7 grid gap-x-10 gap-y-4 sm:grid-cols-2">
              {SCOPE.map((item) => (
                <li key={item} className="flex gap-2.5 text-[15px] leading-[23px] text-[#42526B]">
                  <CheckIcon className="mt-1 text-[#12A085]" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <PricingCta href={PRICING_LINKS.sales}>Contact Enterprise Sales</PricingCta>
              <PricingCta href={PRICING_LINKS.demo} variant="soft">
                Request an HR Demo
              </PricingCta>
              <ArrowLink href={PRICING_LINKS.trust}>Visit the Trust Center</ArrowLink>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <PlaceholderImage
              src="/images/pricing/enterprise-partners-handshake.webp"
              alt="Business partners shaking hands across a meeting table"
              loading="lazy"
              className="mx-auto aspect-square w-full max-w-[544px] rounded-3xl"
            />
          </Reveal>
        </div>
      </PricingContainer>
    </section>
  );
}
