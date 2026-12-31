"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui";
import { PLANS } from "./plans";
import {
  ArrowLink,
  PRICING_LINKS,
  PricingContainer,
  PricingCta,
  headingClass,
} from "./shared";

/**
 * `tier` is the index in PLANS of the lowest plan that covers the answer.
 * The recommendation is the highest tier among the answers, so it never points
 * to a higher plan than the answers require. `summary` is mid-sentence wording.
 */
type Option = { label: string; tier: number; summary: string };

const ENTITY_OPTIONS: Option[] = [
  { label: "1", tier: 0, summary: "1 legal entity" },
  { label: "2–5", tier: 1, summary: "2–5 legal entities" },
  { label: "6–20", tier: 2, summary: "6–20 legal entities" },
  { label: "20+", tier: 3, summary: "20+ legal entities" },
];

const NEED_OPTIONS: Option[] = [
  { label: "Core HR", tier: 0, summary: "core HR" },
  { label: "Automation + performance", tier: 1, summary: "automation + performance" },
  { label: "SSO/API + cross-entity control", tier: 2, summary: "SSO/API + cross-entity control" },
  { label: "Contract-grade governance", tier: 3, summary: "contract-grade governance" },
];

const CAPABILITY_OPTIONS: Option[] = [
  { label: "Custom workflows", tier: 1, summary: "custom workflows" },
  { label: "Performance", tier: 1, summary: "performance" },
  { label: "Custom analytics", tier: 1, summary: "custom analytics" },
  { label: "API read", tier: 1, summary: "API read" },
  { label: "Webhooks", tier: 2, summary: "webhooks" },
  { label: "SSO", tier: 2, summary: "SSO" },
  { label: "SCIM", tier: 3, summary: "SCIM" },
  { label: "Sandbox", tier: 3, summary: "sandbox" },
  { label: "Custom integrations", tier: 3, summary: "custom integrations" },
];

function joinList(items: string[]) {
  if (items.length < 2) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

function OptionGroup({
  legend,
  options,
  selected,
  onSelect,
}: {
  legend: string;
  options: Option[];
  selected: string[];
  onSelect: (option: Option) => void;
}) {
  return (
    <fieldset>
      <legend className="text-base font-semibold text-[#102A43]">{legend}</legend>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {options.map((option) => {
          const isSelected = selected.includes(option.label);
          return (
            <button
              key={option.label}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(option)}
              className={`min-h-[42px] cursor-pointer rounded-lg border px-[17px] text-[15px] font-medium transition-colors ${
                isSelected
                  ? "border-[#102A43] bg-[#102A43] text-white"
                  : "border-[#E0E6ED] bg-white text-[#172033] hover:border-[#315EFB]"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function PlanSelectorSection() {
  const [entity, setEntity] = useState(ENTITY_OPTIONS[1]);
  const [need, setNeed] = useState(NEED_OPTIONS[1]);
  const [capabilities, setCapabilities] = useState(["Custom workflows", "Performance"]);
  const [employees, setEmployees] = useState("50");

  const required = CAPABILITY_OPTIONS.filter((o) => capabilities.includes(o.label));
  const plan = PLANS[Math.max(entity.tier, need.tier, ...required.map((o) => o.tier))];

  const reason = `${entity.summary}, ${need.summary}${
    required.length ? `, ${joinList(required.map((o) => o.summary))} required` : ""
  }.`;

  const headcount = Number(employees);
  let estimate = "—";
  let estimateNote = "";
  if (!plan.pricing) {
    estimate = "Custom";
    estimateNote = "Contracted volume, scope and SLA";
  } else if (Number.isInteger(headcount) && headcount > 0) {
    const { monthly, monthlyMinimum } = plan.pricing;
    const usage = headcount * monthly;
    estimate = `$${Math.max(usage, monthlyMinimum).toLocaleString("en-US")}/month`;
    const basis =
      usage < monthlyMinimum
        ? `$${monthlyMinimum} monthly minimum`
        : `${headcount.toLocaleString("en-US")} active employees at $${monthly}`;
    estimateNote = `${basis}, before taxes and separate services.`;
  }

  // Scale and Enterprise already lead with a sales CTA, so they use their own
  // second action instead of repeating it.
  const secondaryCta =
    plan.id === "scale" || plan.id === "enterprise"
      ? plan.secondaryCta
      : { label: "Talk to HR Sales", href: PRICING_LINKS.sales };

  const toggleCapability = ({ label }: Option) =>
    setCapabilities((current) =>
      current.includes(label)
        ? current.filter((item) => item !== label)
        : [...current, label]
    );

  return (
    <section className="bg-[#F5F7FA] py-16 lg:py-24">
      <PricingContainer>
        <Reveal>
          <h2 className={`${headingClass} text-[#102A43]`}>
            Not sure which Zoiko HR plan fits?
          </h2>
          <p className="mt-3 max-w-[700px] text-[17px] leading-[27px] text-[#42526B]">
            Answer four questions. The recommendation follows plan limits only,
            and never points to a higher plan than your answers require.
          </p>
        </Reveal>

        <Reveal
          amount={0.1}
          className="mt-11 grid overflow-hidden rounded-2xl border border-[#E9EDF3] bg-white lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_420px]"
        >
          <div className="space-y-8 p-6 sm:p-10">
            <OptionGroup
              legend="How many active legal entities do you run?"
              options={ENTITY_OPTIONS}
              selected={[entity.label]}
              onSelect={setEntity}
            />
            <OptionGroup
              legend="What is your main operating need?"
              options={NEED_OPTIONS}
              selected={[need.label]}
              onSelect={setNeed}
            />
            <OptionGroup
              legend="Which capabilities do you require?"
              options={CAPABILITY_OPTIONS}
              selected={capabilities}
              onSelect={toggleCapability}
            />
            <label className="block">
              <span className="block text-base font-semibold text-[#102A43]">
                How many active employees do you have?
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={1}
                step={1}
                value={employees}
                onChange={(e) => setEmployees(e.target.value)}
                className="mt-2.5 h-[46px] w-[180px] rounded-lg border border-[#E0E6ED] bg-white px-3.5 text-[15px] text-[#172033]"
              />
            </label>
          </div>

          <div className="bg-[#102A43] p-6 text-white sm:p-9">
            <div aria-live="polite">
              <p className="text-sm font-medium text-[#9BABC1]">Recommended plan</p>
              <p className="font-heading mt-1 text-[44px] font-semibold leading-[1.25] tracking-[-0.02em]">
                {plan.name}
              </p>
              <p className="mt-3 text-[15px] leading-[23px] text-[#C9D6EB]">{reason}</p>
              <div className="mt-6 rounded-xl border border-[#1E3F62] bg-[#16385A] px-5 py-[18px]">
                <p className="text-sm font-medium text-[#9BABC1]">Estimated subscription</p>
                <p className="font-heading mt-0.5 text-[26px] font-semibold leading-9">
                  {estimate}
                </p>
                <p className="text-sm leading-[21px] text-[#C9D6EB]">{estimateNote}</p>
              </div>
            </div>
            <PricingCta href={plan.primaryCta.href} variant="yellow" className="mt-6 w-full">
              {plan.primaryCta.label}
            </PricingCta>
            <PricingCta href={secondaryCta.href} variant="outlineLight" className="mt-2.5 w-full">
              {secondaryCta.label}
            </PricingCta>
            <div className="mt-5">
              <ArrowLink href={PRICING_LINKS.compare} className="text-[#7EA2FF]">
                See why this fits
              </ArrowLink>
            </div>
            <p className="mt-6 text-sm leading-[21px] text-[#9BABC1]">
              Your answers stay in this browser until you choose to contact us.
            </p>
          </div>
        </Reveal>
      </PricingContainer>
    </section>
  );
}
