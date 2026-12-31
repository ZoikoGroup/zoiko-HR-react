import { Reveal } from "@/components/ui";
import { ArrowLink, PRICING_LINKS, PricingContainer, headingClass } from "./shared";

const ITEMS = [
  { kind: "service", title: "Implementation and configuration", text: "Scoped separately, except where an Enterprise Order Form includes it." },
  { kind: "service", title: "Data migration", text: "Migration assistance is available as a scoped service." },
  { kind: "service", title: "Custom integration engineering", text: "API access is a plan entitlement. Engineering work is not; Enterprise covers it by SOW or Order Form." },
  { kind: "product", title: "Zoiko Payroll", text: "Its own subscription unless a Zoiko One bundle expressly includes it. The connector can still link the two." },
  { kind: "product", title: "ZoikoTime", text: "Its own subscription unless an eligible Zoiko One bundle includes it." },
] as const;

export function OutsidePlanSection() {
  return (
    <section className="bg-[#F5F7FA] py-16 lg:py-24">
      <PricingContainer>
        <Reveal>
          <h2 className={`${headingClass} text-[#102A43]`}>
            What is priced outside your plan
          </h2>
          <p className="mt-3 max-w-[650px] text-[17px] leading-[27px] text-[#42526B]">
            Plan prices cover Zoiko HR software. These services and products are
            contracted on their own.
          </p>
        </Reveal>

        <div className="mt-11 grid gap-5 md:grid-cols-6">
          {ITEMS.map(({ kind, title, text }, i) => (
            <Reveal
              key={title}
              delay={(i % 3) * 0.06}
              className={kind === "service" ? "md:col-span-2" : "md:col-span-3"}
            >
              <article className="h-full rounded-2xl border border-[#E9EDF3] bg-white p-[26px]">
                <span
                  className={`inline-block rounded-full px-3 py-1 text-[13px] font-semibold leading-[18px] ${
                    kind === "service"
                      ? "bg-[#EAF2FF] text-[#0048DF]"
                      : "bg-[#E5F7F3] text-[#0B6B5B]"
                  }`}
                >
                  Separate {kind}
                </span>
                <h3 className="mt-3.5 text-[17px] font-semibold leading-6 text-[#102A43]">
                  <span className="font-body">{title}</span>
                </h3>
                <p className="mt-1.5 text-[15px] leading-[23px] text-[#42526B]">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-[#D3E2FD] bg-[#EAF2FF] px-7 py-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="text-[17px] font-semibold leading-6 text-[#102A43]">
              <span className="font-body">Need a connected business suite?</span>
            </h3>
            <p className="text-[15px] leading-[23px] text-[#42526B]">
              Zoiko HR can be purchased standalone or supplied through an
              eligible Zoiko One bundle. The same scope is never billed through
              both at once.
            </p>
          </div>
          <span className="flex-none">
            <ArrowLink href={PRICING_LINKS.zoikoOne}>Discover Zoiko One</ArrowLink>
          </span>
        </div>
      </PricingContainer>
    </section>
  );
}
