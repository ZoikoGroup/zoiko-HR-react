"use client";

import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/ui";
import { PLANS, type Plan } from "./plans";
import {
  CheckIcon,
  ChevronIcon,
  PRICING_LINKS,
  PricingContainer,
  PricingCta,
  headingClass,
} from "./shared";

type Billing = "monthly" | "annual";

const BILLING_OPTIONS: { value: Billing; label: string }[] = [
  { value: "monthly", label: "Monthly" },
  { value: "annual", label: "Annual — 2 months included" },
];

function SelectField({
  label,
  options,
  className,
}: {
  label: string;
  options: string[];
  className: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="text-[13px] font-medium text-[#5A687E]">{label}</span>
      <span className="relative mt-1.5 block">
        <ChevronIcon className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[#102A43]" />
        <select className="h-[46px] w-full cursor-pointer appearance-none rounded-lg border border-[#E0E6ED] bg-white pl-8 pr-3 text-[15px] text-[#172033]">
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </span>
    </label>
  );
}

function PlanPrice({ plan, billing }: { plan: Plan; billing: Billing }) {
  const { pricing } = plan;
  const annual = billing === "annual";

  return (
    <>
      <div className="mt-5 flex items-center gap-3.5">
        <span className="font-heading text-[52px] font-bold leading-[1.15] tracking-[-0.02em] text-[#102A43] xl:text-[44px] 2xl:text-[52px]">
          {pricing ? `$${annual ? pricing.annual : pricing.monthly}` : "Custom"}
        </span>
        <span className="text-sm leading-[19px] text-[#717D90]">
          {pricing ? (
            <>
              per active
              <br />
              employee/{annual ? "year" : "month"}
            </>
          ) : (
            "pricing"
          )}
        </span>
      </div>
      <div className="mt-3 min-h-11 text-sm leading-[22px]">
        <p className="font-semibold text-[#102A43]">
          {pricing
            ? `$${pricing.monthlyMinimum} monthly minimum`
            : "Contracted volume, scope and SLA"}
        </p>
        {pricing && (
          <p className="text-[#42526B]">
            {annual
              ? `$${pricing.monthly} per active employee/month on monthly billing`
              : `$${pricing.annual} per employee/year, billed annually`}
          </p>
        )}
      </div>
    </>
  );
}

function PlanCard({ plan, billing }: { plan: Plan; billing: Billing }) {
  const recommended = plan.id === "growth";

  return (
    <article
      className={`relative flex h-full flex-col rounded-2xl bg-white px-6 pb-7 pt-7 ${
        recommended ? "border-2 border-[#315EFB]" : "border border-[#E7E9EC]"
      }`}
    >
      {recommended && (
        <span className="absolute -top-3 left-6 rounded-full bg-[#315EFB] px-3 py-0.5 text-[13px] font-semibold leading-5 text-white">
          Recommended
        </span>
      )}
      <h3 className="text-2xl font-semibold tracking-[-0.01em] text-[#102A43]">
        {plan.name}
      </h3>
      <p className="mt-1.5 min-h-[46px] text-[15px] leading-[23px] text-[#42526B]">
        {plan.tagline}
      </p>
      <PlanPrice plan={plan} billing={billing} />

      <PricingCta
        href={plan.primaryCta.href}
        variant={recommended ? "primary" : "soft"}
        className="mt-5 w-full"
      >
        {plan.primaryCta.label}
      </PricingCta>
      <Link
        href={plan.secondaryCta.href}
        className="mt-3.5 self-center text-[15px] font-semibold text-[#315EFB] hover:underline hover:underline-offset-4"
      >
        {plan.secondaryCta.label}
      </Link>

      <p
        className={`mt-5 rounded-lg px-3.5 py-2 text-sm font-semibold leading-[22px] text-[#102A43] ${
          recommended ? "bg-[#EAF2FF]" : "bg-[#F5F7FA]"
        }`}
      >
        {plan.entityScope}
      </p>
      <ul className="mb-7 mt-5 space-y-[11px]">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-2.5 text-sm leading-[21px] text-[#42526B]">
            <CheckIcon className="mt-[3px] text-[#12A085]" />
            {feature}
          </li>
        ))}
      </ul>
      <div className="mt-auto text-sm leading-[21px]">
        <p className="font-semibold text-[#102A43]">Best for</p>
        <p className="text-[#42526B]">{plan.bestFor}</p>
      </div>
    </article>
  );
}

export function ChoosePlanSection() {
  const [billing, setBilling] = useState<Billing>("monthly");

  return (
    <section className="bg-white py-16 lg:py-24">
      <PricingContainer>
        <Reveal>
          <h2 className={`${headingClass} text-[#102A43]`}>Choose your plan</h2>
          <p className="mt-5 max-w-[950px] text-[17px] leading-[27px] text-[#42526B]">
            Choose Essentials for dependable core HR, Growth for multi-entity
            people operations and performance, Scale for advanced automation,
            identity and integrations, or Enterprise for contracted governance.
            Every paid plan protects core records, self-service, baseline
            security and essential audit history.
          </p>
        </Reveal>

        <div className="mt-8 flex flex-wrap items-end gap-5">
          <SelectField
            label="HR country / region"
            options={["United States"]}
            className="w-[180px]"
          />
          <SelectField label="Currency" options={["USD"]} className="w-28" />
          <fieldset className="min-w-0">
            <legend className="text-[13px] font-medium text-[#5A687E]">Billing</legend>
            <div className="mt-1.5 flex h-[46px] rounded-lg border border-[#E0E6ED] bg-[#F5F7FA] p-1">
              {BILLING_OPTIONS.map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={billing === value}
                  onClick={() => setBilling(value)}
                  className={`cursor-pointer whitespace-nowrap rounded-md px-3 text-[13px] font-semibold transition-colors sm:px-4 sm:text-sm ${
                    billing === value
                      ? "bg-[#102A43] text-white"
                      : "text-[#5A687E] hover:text-[#102A43]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>
          <Link
            href={PRICING_LINKS.billing}
            className="inline-flex items-center gap-2 py-3 text-[15px] font-semibold text-[#315EFB] hover:underline hover:underline-offset-4 lg:ml-auto"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden className="h-4 w-4">
              <circle cx="8" cy="8" r="6.5" />
              <path d="M8 7.3v3.4M8 5.1v.1" />
            </svg>
            How billing works
          </Link>
        </div>

        <div className="mt-11 grid gap-x-5 gap-y-8 md:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.id} delay={i * 0.06} amount={0.05} className="h-full">
              <PlanCard plan={plan} billing={billing} />
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-4 rounded-2xl bg-[#F5F7FA] p-6 text-sm leading-[22px] text-[#42526B] lg:grid-cols-[2fr_3fr] lg:gap-14">
          <p>
            Prices shown per active employee/{billing === "annual" ? "year" : "month"}. Minimum
            subscription applies. Taxes and separately contracted services may
            apply.
          </p>
          <p>
            Zoiko Payroll, ZoikoTime, implementation, custom integration
            engineering and other separately scoped services are not
            automatically included in Zoiko HR plan prices. Eligible Zoiko One
            bundles are governed separately.
          </p>
        </div>
      </PricingContainer>
    </section>
  );
}
