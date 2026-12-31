import { Reveal } from "@/components/ui";
import { ArrowIcon, PricingContainer, headingClass } from "./shared";

const UPGRADES = [
  { from: "Essentials", to: "Growth", how: "Self-service where approved", when: "Immediate after billing succeeds" },
  { from: "Growth", to: "Scale", how: "Self-service or assisted, depending on integration and identity setup", when: "Immediate or implementation-scheduled" },
  { from: "Scale", to: "Enterprise", how: "Sales-assisted, by Order Form", when: "Contract effective date" },
  { from: "Monthly", to: "Annual", how: "Self-service where available", when: "Exact amount shown first" },
];

const DOWNGRADES = [
  {
    from: "Scale",
    to: "Growth",
    example: "SAML SSO configured, full write API and webhooks active, 9 active legal entities.",
    resolved: "Verified local owner login with MFA, integration shutdown or migration, and an entity reduction or archive plan.",
  },
  {
    from: "Growth",
    to: "Essentials",
    example: "3 active legal entities, live performance cycles, custom workflows.",
    resolved: "Entity designation, cycle closure or export, and workflow completion or replacement. History is retained read-only under policy.",
  },
  {
    from: "Enterprise",
    to: "Scale",
    example: "SCIM, multiple IdPs, sandbox promotion or a contracted SLA.",
    resolved: "Assisted transition, with contract and identity dependencies resolved first.",
  },
];

function PlanPath({ from, to }: { from: string; to: string }) {
  return (
    <p className="flex items-center gap-2.5 text-base font-semibold leading-6 text-[#102A43]">
      {from}
      <ArrowIcon className="h-3.5 w-3.5 text-[#315EFB]" />
      <span className="sr-only">to</span>
      {to}
    </p>
  );
}

const cardClass = "h-full rounded-2xl border border-[#E7E9EC] bg-white p-6 sm:p-8";
const cardHeadingClass = "text-[21px] font-semibold tracking-[-0.01em] text-[#102A43]";

export function ChangePlansSection() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <PricingContainer>
        <Reveal>
          <h2 className={`${headingClass} max-w-[560px] text-[#102A43]`}>
            Change plans without putting workforce history at risk.
          </h2>
          <p className="mt-3 max-w-[630px] text-[17px] leading-[27px] text-[#42526B]">
            Upgrades unlock capability after commercial authorization. Downgrades
            show exact impact before the effective date. Required records and
            audit history are not silently deleted.
          </p>
        </Reveal>

        <div className="mt-11 grid gap-5 lg:grid-cols-[5fr_7fr]">
          <Reveal amount={0.1} className="h-full">
            <div className={cardClass}>
              <h3 className={cardHeadingClass}>Upgrade paths</h3>
              <ul className="mt-2.5 divide-y divide-[#E2E7EF]">
                {UPGRADES.map(({ from, to, how, when }) => (
                  <li key={from} className="py-[18px] last:pb-0">
                    <PlanPath from={from} to={to} />
                    <p className="mt-1 text-[15px] leading-[23px] text-[#42526B]">{how}</p>
                    <p className="text-sm leading-[23px] text-[#5A687E]">{when}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal amount={0.1} delay={0.08} className="h-full">
            <div className={cardClass}>
              <h3 className={cardHeadingClass}>What a downgrade review checks</h3>
              <ul className="mt-2.5 divide-y divide-[#E2E7EF]">
                {DOWNGRADES.map(({ from, to, example, resolved }) => (
                  <li key={from} className="py-[18px] last:pb-0">
                    <PlanPath from={from} to={to} />
                    <dl className="mt-2 grid gap-3 text-[15px] leading-[23px] text-[#42526B] sm:grid-cols-[2fr_3fr] sm:gap-8">
                      <div>
                        <dt className="text-sm font-semibold text-[#172033]">Example in use</dt>
                        <dd>{example}</dd>
                      </div>
                      <div>
                        <dt className="text-sm font-semibold text-[#172033]">
                          Resolved before the effective date
                        </dt>
                        <dd>{resolved}</dd>
                      </div>
                    </dl>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <p className="mt-5 rounded-2xl border border-[#CFE0FF] bg-[#EAF2FF] px-7 py-6 text-base leading-[25px] text-[#102A43]">
          A downgrade is a controlled migration, not a destructive switch. If the
          target plan would create authentication, data, workflow or contract
          risk, the change is blocked until that risk is resolved.
        </p>
      </PricingContainer>
    </section>
  );
}
