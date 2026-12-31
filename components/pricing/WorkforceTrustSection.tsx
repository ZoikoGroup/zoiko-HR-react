import { PlaceholderImage, Reveal } from "@/components/ui";
import { ArrowLink, CheckIcon, PRICING_LINKS, PricingContainer, headingClass } from "./shared";

const PROTECTIONS = [
  "Tenant isolation",
  "Baseline security",
  "MFA availability",
  "Role-based authorization",
  "Privacy rights",
  "Essential auditability and protected historical records",
];

const AI_BOUNDARIES = [
  "AI cannot bypass HR role permissions, field-level restrictions, purpose controls or tenant boundaries.",
  "Plans differ by use-case depth, approved data sources, governance and administrative control — never by reduced safety in lower tiers.",
  "No hidden employee scoring or ranking, and no autonomous consequential employment decisions, on any plan.",
];

export function WorkforceTrustSection() {
  return (
    <section className="bg-[#102A43] py-16 text-white lg:py-24">
      <PricingContainer>
        <Reveal>
          <h2 className={headingClass}>Workforce trust is not a premium feature.</h2>
          <p className="mt-3 text-[17px] leading-[27px] text-[#C9D6EB]">
            These protections apply across every paid plan.
          </p>
        </Reveal>

        <ul className="mt-11 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
          {PROTECTIONS.map((item) => (
            <li
              key={item}
              className="flex min-h-[66px] items-center rounded-xl border border-[#254669] bg-[#16385A] px-[22px] py-4 text-base font-semibold leading-6"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-16 grid items-center gap-10 lg:grid-cols-2 lg:gap-[88px]">
          <Reveal>
            <PlaceholderImage
              src="/images/pricing/ai-boundaries-handshake.webp"
              alt="Illustration of a person and an AI assistant shaking hands"
              loading="lazy"
              className="aspect-[652/367] w-full rounded-3xl"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="text-[25px] font-semibold leading-tight tracking-[-0.01em] sm:text-[28px]">
              The same AI boundaries on every plan
            </h3>
            <ul className="mt-6 space-y-4">
              {AI_BOUNDARIES.map((item) => (
                <li key={item} className="flex gap-2.5 text-base leading-[25px] text-[#C9D6EB]">
                  <CheckIcon className="mt-[5px] text-[#3DD9B0]" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <ArrowLink href={PRICING_LINKS.trust} className="text-[#7EA2FF]">
                Visit the Trust Center
              </ArrowLink>
            </div>
          </Reveal>
        </div>
      </PricingContainer>
    </section>
  );
}
