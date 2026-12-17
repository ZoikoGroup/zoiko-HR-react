"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/ui";

export type BillingCycle = "monthly" | "yearly";
export type PlanChoice = "Core" | "Advanced" | "Enterprise";

export type QuoteSelection = {
  plan: PlanChoice;
  employees: number;
  billing: BillingCycle;
};

type HolidayPricingSectionProps = {
  onSelectPlan?: (selection: QuoteSelection) => void;
};

const CORE_LIST = [
  "Employee records & organisation",
  "Documents & HR requests",
  "Leave & absence",
  "Role-based access",
  "Employee self-service",
  "Email support",
];

const ADVANCED_LIST = [
  "Everything in Core",
  "Configurable change workflows",
  "Performance & reviews",
  "Reporting",
  "Manager self-service",
  "Priority support",
];

const ENTERPRISE_LIST = [
  "Everything in Advanced",
  "Multi-entity & regional setup",
  "Advanced permissions",
  "Audit history exports",
  "Implementation support",
  "Named success manager",
];

function formatCurrency(value: number) {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function clampEmployees(value: number, min: number) {
  if (!Number.isFinite(value) || Number.isNaN(value)) return min;
  return Math.max(min, Math.min(100000, Math.round(value)));
}

export function HolidayPricingSection({
  onSelectPlan,
}: HolidayPricingSectionProps) {
  const [billing, setBilling] = useState<BillingCycle>("yearly");
  const [coreEmployees, setCoreEmployees] = useState<number>(50);
  const [advancedEmployees, setAdvancedEmployees] = useState<number>(50);
  const [enterpriseEmployees, setEnterpriseEmployees] = useState<number>(100);

  const isYearly = billing === "yearly";

  // Core pricing maths
  const coreRegular = 6;
  const coreDisplayRate = isYearly ? coreRegular * 0.85 : coreRegular * 0.7;
  const coreFirstYear = coreRegular * 10.2 * coreEmployees;
  const coreSaving = coreRegular * 1.8 * coreEmployees;
  const coreRenewal = coreRegular * 12 * coreEmployees;

  // Advanced pricing maths
  const advRegular = 10;
  const advDisplayRate = isYearly ? advRegular * 0.85 : advRegular * 0.7;
  const advFirstYear = advRegular * 10.2 * advancedEmployees;
  const advSaving = advRegular * 1.8 * advancedEmployees;
  const advRenewal = advRegular * 12 * advancedEmployees;

  // Enterprise baseline maths (illustrative only)
  const entRegular = 16;
  const entBaseline = entRegular * 12 * enterpriseEmployees;

  const handleSelectQuote = (plan: PlanChoice, employees: number) => {
    const detail: QuoteSelection = { plan, employees, billing };
    onSelectPlan?.(detail);
    window.dispatchEvent(
      new CustomEvent<QuoteSelection>("holiday-quote-select", { detail })
    );
    const el = document.getElementById("quote-form");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-[#F6F8FB] py-20 lg:py-[112px]"
    >
      {/* Decorative soft background circles */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 -top-[260px] h-[520px] w-[520px] rounded-full bg-[#EEC33C]/16"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-[180px] -right-[140px] h-[420px] w-[420px] rounded-full bg-[#4CC6D4]/12"
      />

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[132px]">
        {/* Header */}
        <Reveal>
          <div className="mx-auto max-w-[760px] text-center">
            <div className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#EEC33C]" />
              <span className="text-[13px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#0B5290]">
                Seasonal pricing
              </span>
            </div>

            <h2 className="mt-3 text-3xl font-extrabold leading-[1.15] tracking-[-0.015em] text-[#122238] sm:text-[40px]">
              Simple per-employee pricing,{" "}
              <span
                className="inline-block px-1"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(246, 217, 120, 0) 58%, rgba(246, 217, 120, 1) 58%, rgba(246, 217, 120, 1) 92%, rgba(246, 217, 120, 0) 92%)",
                }}
              >
                seasonal savings
              </span>
            </h2>

            <p className="mt-4 text-[17px] leading-[27.2px] text-[#46566B]">
              Seasonal savings on eligible Zoiko HR Core and Advanced
              subscriptions. Set your employee count to see your first-year
              cost.
            </p>
          </div>
        </Reveal>

        {/* Promo Pills */}
        <Reveal delay={0.06}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <div className="flex flex-wrap items-center gap-2.5 rounded-full border border-[#E6EAF0] bg-white px-[19px] py-2.5 shadow-[0_4px_14px_rgba(18,34,56,0.06)]">
              <span className="rounded-full bg-[#E5484D] px-2.5 py-1 text-[12px] font-extrabold leading-none text-white">
                30% OFF
              </span>
              <span className="text-[14px] font-semibold text-[#122238]">
                Monthly billing:
              </span>
              <span className="text-[14px] font-black text-[#0B5290]">
                30% off first 6 months
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 rounded-full border border-[#E6EAF0] bg-white px-[19px] py-2.5 shadow-[0_4px_14px_rgba(18,34,56,0.06)]">
              <span className="rounded-full bg-[#4CC6D4] px-2.5 py-1 text-[12px] font-extrabold leading-none text-[#081B31]">
                15%
              </span>
              <span className="text-[14px] font-semibold text-[#122238]">
                Annual prepaid:
              </span>
              <span className="text-[14px] font-black text-[#0B5290]">
                15% first-year annual credit
              </span>
            </div>
          </div>
        </Reveal>

        {/* Billing Option Radiogroup */}
        <Reveal delay={0.1}>
          <div className="mt-7 flex flex-col items-center">
            <div
              role="radiogroup"
              aria-label="Billing option"
              className="inline-flex flex-wrap items-center justify-center rounded-full border border-[#E6EAF0] bg-white p-[7px] shadow-[0_4px_14px_rgba(18,34,56,0.06)]"
            >
              <button
                type="button"
                role="radio"
                aria-checked={!isYearly}
                onClick={() => setBilling("monthly")}
                className={`inline-flex h-[50px] items-center gap-2.5 rounded-full px-7 text-[16px] font-bold transition-all ${
                  !isYearly
                    ? "bg-[#0B5290] text-white"
                    : "text-[#46566B] hover:text-[#122238]"
                }`}
              >
                <span>Monthly</span>
                <span
                  className={`rounded-full px-2.5 py-1 text-[12px] font-extrabold leading-none ${
                    !isYearly
                      ? "bg-[#EEC33C] text-[#0B2440]"
                      : "bg-[#FFF6D9] text-[#8A6A00]"
                  }`}
                >
                  30% off 6 mo
                </span>
              </button>

              <button
                type="button"
                role="radio"
                aria-checked={isYearly}
                onClick={() => setBilling("yearly")}
                className={`inline-flex h-[50px] items-center gap-2.5 rounded-full px-7 text-[16px] font-bold transition-all ${
                  isYearly
                    ? "bg-[#0B5290] text-white"
                    : "text-[#46566B] hover:text-[#122238]"
                }`}
              >
                <span>Yearly</span>
                <span
                  className={`rounded-full px-2.5 py-1 text-[12px] font-extrabold leading-none ${
                    isYearly
                      ? "bg-[#EEC33C] text-[#0B2440]"
                      : "bg-[#FFF6D9] text-[#8A6A00]"
                  }`}
                >
                  15% credit
                </span>
              </button>
            </div>

            <p className="mt-3.5 max-w-[630px] text-center text-[14px] leading-[22.4px] text-[#6B7A8F]">
              {isYearly
                ? "Yearly (annual prepaid): 15% first-year annual credit, shown as an effective monthly rate. Renews at the normal annual rate."
                : "Monthly billing: 30% off eligible recurring software charges for the first 6 months, then standard price from month 7."}
            </p>
          </div>
        </Reveal>

        {/* 3 Pricing Cards */}
        <div className="mt-12 grid items-center gap-7 lg:grid-cols-3">
          {/* CORE CARD */}
          <Reveal delay={0.05}>
            <article className="relative flex flex-col rounded-[28px] border border-[#E6EAF0] bg-white p-8 shadow-[0_18px_40px_rgba(18,34,56,0.09)]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#6B7A8F]">
                    For growing teams
                  </p>
                  <h3 className="mt-1.5 text-[24px] font-extrabold leading-[1.2] text-[#122238]">
                    Zoiko HR Core
                  </h3>
                </div>

                {/* Red Circular Promo Badge */}
                <div className="flex h-[90px] w-[90px] shrink-0 rotate-[-6deg] flex-col items-center justify-center rounded-full bg-[#E5484D] text-center text-white shadow-[0_10px_22px_rgba(229,72,77,0.35)]">
                  <span className="text-[22px] font-extrabold leading-none">
                    {isYearly ? "15%" : "30%"}
                  </span>
                  <span className="mt-1 text-[10px] font-extrabold uppercase tracking-[0.08em]">
                    {isYearly ? "Credit" : "Off 6 mo"}
                  </span>
                </div>
              </div>

              {/* Price Display */}
              <div className="mt-7 flex items-baseline gap-3">
                <span className="text-[22px] font-bold text-[#9AA6B6] line-through">
                  {formatCurrency(coreRegular)}
                </span>
                <span className="text-[56px] font-extrabold leading-none tracking-[-0.02em] text-[#122238]">
                  {formatCurrency(coreDisplayRate)}
                </span>
              </div>
              <p className="mt-3 text-[16px] text-[#46566B]">
                / employee / month
              </p>
              <p className="mt-1 text-[14px] text-[#6B7A8F]">
                {isYearly
                  ? "Effective first-year rate · billed annually · USD"
                  : "First 6 months, then $6.00/mo · billed monthly · USD"}
              </p>

              {/* Employee Stepper */}
              <div className="mt-7 flex items-center justify-between gap-2 rounded-[14px] border border-[#E6EAF0] bg-white px-4 py-3">
                <div>
                  <label
                    htmlFor="core-employees"
                    className="block text-[14px] font-semibold text-[#122238]"
                  >
                    Employees
                  </label>
                  <span className="text-[12px] font-medium text-[#6B7A8F]">
                    Minimum 10
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Decrease Core employees"
                    onClick={() =>
                      setCoreEmployees((n) => clampEmployees(n - 5, 10))
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#E6EAF0] bg-[#F6F8FB] text-[20px] font-bold text-[#0B5290] transition-colors hover:bg-[#E7EEF7]"
                  >
                    −
                  </button>
                  <input
                    id="core-employees"
                    type="number"
                    min={10}
                    value={coreEmployees}
                    onChange={(e) =>
                      setCoreEmployees(
                        clampEmployees(Number(e.target.value), 10)
                      )
                    }
                    className="h-9 w-[70px] rounded-[10px] border border-[#E6EAF0] bg-white text-center text-[16px] font-bold text-[#122238] outline-none focus:border-[#0B5290]"
                  />
                  <button
                    type="button"
                    aria-label="Increase Core employees"
                    onClick={() =>
                      setCoreEmployees((n) => clampEmployees(n + 5, 10))
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#E6EAF0] bg-[#F6F8FB] text-[20px] font-bold text-[#0B5290] transition-colors hover:bg-[#E7EEF7]"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Cost Breakdown Box */}
              <div className="mt-4 grid grid-cols-3 gap-2 rounded-[16px] bg-[#F6F8FB] p-4">
                <div>
                  <div className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#6B7A8F]">
                    Your first year
                  </div>
                  <div className="mt-1 text-[15px] font-extrabold text-[#122238]">
                    {formatCurrency(coreFirstYear)}
                  </div>
                </div>
                <div>
                  <div className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#6B7A8F]">
                    You save
                  </div>
                  <div className="mt-1 text-[15px] font-extrabold text-[#14936B]">
                    {formatCurrency(coreSaving)}
                  </div>
                </div>
                <div>
                  <div className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#6B7A8F]">
                    Renews at
                  </div>
                  <div className="mt-1 text-[15px] font-extrabold text-[#122238]">
                    {formatCurrency(coreRenewal)}/yr
                  </div>
                </div>
              </div>

              {/* CTA */}
              <button
                type="button"
                onClick={() => handleSelectQuote("Core", coreEmployees)}
                className="mt-6 flex h-[58px] w-full items-center justify-center rounded-full bg-[#0B5290] px-5 text-[17px] font-bold text-white shadow-[0_12px_24px_rgba(11,82,144,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#094375]"
              >
                {isYearly
                  ? "Claim 15% credit on Core"
                  : "Claim 30% off on Core"}
              </button>

              {/* Feature List */}
              <ul className="mt-7 space-y-3">
                {CORE_LIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-[16px] text-[#122238]"
                  >
                    <Image
                      src="/images/holiday-sales/icons/check-circle-teal.svg"
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-[14px] text-[#6B7A8F]">
                Minimum 10 employees
              </p>
            </article>
          </Reveal>

          {/* ADVANCED CARD (DARK NAVY HIGHLIGHT) */}
          <Reveal delay={0.1}>
            <article className="relative flex flex-col rounded-[28px] border border-[#0B2440] bg-[#0B2440] p-8 text-white shadow-[0_30px_70px_rgba(11,36,64,0.22)] lg:py-11">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center rounded-full bg-[#4CC6D4] px-3.5 py-2 text-[12px] font-extrabold uppercase leading-none tracking-[0.1em] text-[#081B31]">
                    Most popular
                  </span>
                  <h3 className="mt-3 text-[24px] font-extrabold leading-[1.2] text-white">
                    Zoiko HR Advanced
                  </h3>
                </div>

                {/* Red Circular Promo Badge */}
                <div className="flex h-[90px] w-[90px] shrink-0 rotate-[-6deg] flex-col items-center justify-center rounded-full bg-[#E5484D] text-center text-white shadow-[0_10px_22px_rgba(229,72,77,0.35)]">
                  <span className="text-[22px] font-extrabold leading-none">
                    {isYearly ? "15%" : "30%"}
                  </span>
                  <span className="mt-1 text-[10px] font-extrabold uppercase tracking-[0.08em]">
                    {isYearly ? "Credit" : "Off 6 mo"}
                  </span>
                </div>
              </div>

              {/* Price Display */}
              <div className="mt-7 flex items-baseline gap-3">
                <span className="text-[22px] font-bold text-[#7D90A8] line-through">
                  {formatCurrency(advRegular)}
                </span>
                <span className="text-[56px] font-extrabold leading-none tracking-[-0.02em] text-white sm:text-[62px]">
                  {formatCurrency(advDisplayRate)}
                </span>
              </div>
              <p className="mt-3 text-[16px] text-[#C9D6E6]">
                / employee / month
              </p>
              <p className="mt-1 text-[14px] text-[#93A7C0]">
                {isYearly
                  ? "Effective first-year rate · billed annually · USD"
                  : "First 6 months, then $10.00/mo · billed monthly · USD"}
              </p>

              {/* Employee Stepper */}
              <div className="mt-7 flex items-center justify-between gap-2 rounded-[14px] border border-white/12 bg-white/6 px-4 py-3">
                <div>
                  <label
                    htmlFor="advanced-employees"
                    className="block text-[14px] font-semibold text-white"
                  >
                    Employees
                  </label>
                  <span className="text-[12px] font-medium text-[#93A7C0]">
                    Minimum 25
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Decrease Advanced employees"
                    onClick={() =>
                      setAdvancedEmployees((n) => clampEmployees(n - 5, 25))
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-white/18 bg-white/10 text-[20px] font-bold text-white transition-colors hover:bg-white/20"
                  >
                    −
                  </button>
                  <input
                    id="advanced-employees"
                    type="number"
                    min={25}
                    value={advancedEmployees}
                    onChange={(e) =>
                      setAdvancedEmployees(
                        clampEmployees(Number(e.target.value), 25)
                      )
                    }
                    className="h-9 w-[70px] rounded-[10px] border border-white/20 bg-[#081B31] text-center text-[16px] font-bold text-white outline-none focus:border-[#4CC6D4]"
                  />
                  <button
                    type="button"
                    aria-label="Increase Advanced employees"
                    onClick={() =>
                      setAdvancedEmployees((n) => clampEmployees(n + 5, 25))
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-white/18 bg-white/10 text-[20px] font-bold text-white transition-colors hover:bg-white/20"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Cost Breakdown Box */}
              <div className="mt-4 grid grid-cols-3 gap-2 rounded-[16px] bg-white/7 p-4">
                <div>
                  <div className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#93A7C0]">
                    Your first year
                  </div>
                  <div className="mt-1 text-[15px] font-extrabold text-white">
                    {formatCurrency(advFirstYear)}
                  </div>
                </div>
                <div>
                  <div className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#93A7C0]">
                    You save
                  </div>
                  <div className="mt-1 text-[15px] font-extrabold text-[#4CC6D4]">
                    {formatCurrency(advSaving)}
                  </div>
                </div>
                <div>
                  <div className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#93A7C0]">
                    Renews at
                  </div>
                  <div className="mt-1 text-[15px] font-extrabold text-white">
                    {formatCurrency(advRenewal)}/yr
                  </div>
                </div>
              </div>

              {/* CTA */}
              <button
                type="button"
                onClick={() =>
                  handleSelectQuote("Advanced", advancedEmployees)
                }
                className="mt-6 flex h-[58px] w-full items-center justify-center rounded-full bg-[#4CC6D4] px-5 text-[17px] font-bold text-[#081B31] shadow-[0_12px_24px_rgba(76,198,212,0.35)] transition-all hover:-translate-y-0.5 hover:bg-[#5cd4e2]"
              >
                {isYearly
                  ? "Claim 15% credit on Advanced"
                  : "Claim 30% off on Advanced"}
              </button>

              {/* Feature List */}
              <ul className="mt-7 space-y-3">
                {ADVANCED_LIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-[16px] text-[#E6EDF6]"
                  >
                    <Image
                      src="/images/holiday-sales/icons/check-circle-teal.svg"
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-[14px] text-[#93A7C0]">
                Minimum 25 employees
              </p>
            </article>
          </Reveal>

          {/* ENTERPRISE CARD (QUOTE-LED) */}
          <Reveal delay={0.15}>
            <article className="relative flex flex-col rounded-[28px] border border-[#E6EAF0] bg-white p-8 shadow-[0_18px_40px_rgba(18,34,56,0.09)]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#6B7A8F]">
                    Multi-entity &amp; global
                  </p>
                  <h3 className="mt-1.5 text-[24px] font-extrabold leading-[1.2] text-[#122238]">
                    Zoiko HR Enterprise
                  </h3>
                </div>

                {/* Dashed Quote Only Badge */}
                <div className="flex h-[84px] w-[84px] shrink-0 flex-col items-center justify-center rounded-full border-2 border-dashed border-[#EEC33C] bg-[#FFF6D9] text-center text-[#7A5C00]">
                  <span className="text-[13px] font-extrabold leading-[1.05]">
                    Quote
                  </span>
                  <span className="mt-0.5 text-[10px] font-extrabold uppercase tracking-[0.08em]">
                    Only
                  </span>
                </div>
              </div>

              {/* Price Display */}
              <div className="mt-7">
                <span className="text-[56px] font-extrabold leading-none tracking-[-0.02em] text-[#122238]">
                  {formatCurrency(entRegular)}
                </span>
              </div>
              <p className="mt-3 text-[16px] text-[#46566B]">
                / employee / month
              </p>
              <p className="mt-1 text-[14px] text-[#6B7A8F]">
                Illustrative base rate · USD · scoped by quote
              </p>

              {/* Employee Stepper */}
              <div className="mt-7 flex items-center justify-between gap-2 rounded-[14px] border border-[#E6EAF0] bg-white px-4 py-3">
                <div>
                  <label
                    htmlFor="enterprise-employees"
                    className="block text-[14px] font-semibold text-[#122238]"
                  >
                    Employees
                  </label>
                  <span className="text-[12px] font-medium text-[#6B7A8F]">
                    Minimum 100
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Decrease Enterprise employees"
                    onClick={() =>
                      setEnterpriseEmployees((n) => clampEmployees(n - 10, 100))
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#E6EAF0] bg-[#F6F8FB] text-[20px] font-bold text-[#0B5290] transition-colors hover:bg-[#E7EEF7]"
                  >
                    −
                  </button>
                  <input
                    id="enterprise-employees"
                    type="number"
                    min={100}
                    value={enterpriseEmployees}
                    onChange={(e) =>
                      setEnterpriseEmployees(
                        clampEmployees(Number(e.target.value), 100)
                      )
                    }
                    className="h-9 w-[70px] rounded-[10px] border border-[#E6EAF0] bg-white text-center text-[16px] font-bold text-[#122238] outline-none focus:border-[#0B5290]"
                  />
                  <button
                    type="button"
                    aria-label="Increase Enterprise employees"
                    onClick={() =>
                      setEnterpriseEmployees((n) => clampEmployees(n + 10, 100))
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#E6EAF0] bg-[#F6F8FB] text-[20px] font-bold text-[#0B5290] transition-colors hover:bg-[#E7EEF7]"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Cost Breakdown Box */}
              <div className="mt-4 grid grid-cols-3 gap-2 rounded-[16px] bg-[#F6F8FB] p-4">
                <div>
                  <div className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#6B7A8F]">
                    Promo price
                  </div>
                  <div className="mt-1 text-[15px] font-extrabold text-[#122238]">
                    Quote only
                  </div>
                </div>
                <div>
                  <div className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#6B7A8F]">
                    Saving
                  </div>
                  <div className="mt-1 text-[15px] font-extrabold text-[#122238]">
                    Quote only
                  </div>
                </div>
                <div>
                  <div className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#6B7A8F]">
                    Baseline
                  </div>
                  <div className="mt-1 text-[15px] font-extrabold text-[#122238]">
                    {formatCurrency(entBaseline)}/yr
                  </div>
                </div>
              </div>

              {/* CTA */}
              <button
                type="button"
                onClick={() =>
                  handleSelectQuote("Enterprise", enterpriseEmployees)
                }
                className="mt-6 flex h-[58px] w-full items-center justify-center rounded-full bg-[#0B5290] px-5 text-[17px] font-bold text-white shadow-[0_12px_24px_rgba(11,82,144,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#094375]"
              >
                Request a quote
              </button>

              {/* Feature List */}
              <ul className="mt-7 space-y-3">
                {ENTERPRISE_LIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-[16px] text-[#122238]"
                  >
                    <Image
                      src="/images/holiday-sales/icons/check-circle-teal.svg"
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-[14px] text-[#6B7A8F]">
                Minimum 100 employees
              </p>

              {/* Enterprise note */}
              <div className="mt-4 rounded-[12px] bg-[#FFF6D9] px-3.5 py-3 text-[13px] leading-[1.5] text-[#6B5100]">
                Enterprise is separately scoped. Any seasonal offer is subject
                to approval and is not applied automatically. Baseline shown is
                illustrative only.
              </div>
            </article>
          </Reveal>
        </div>

        {/* Offer Terms Card */}
        <Reveal delay={0.12}>
          <div
            id="offer-terms"
            className="mt-10 rounded-[18px] border border-[#E6EAF0] bg-white p-6 shadow-[0_4px_14px_rgba(18,34,56,0.06)] sm:p-7"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <Image
                src="/images/holiday-sales/icons/offer-terms-icon.svg"
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 shrink-0"
              />
              <div>
                <h3 className="text-[16px] font-bold text-[#122238]">
                  Offer terms
                </h3>
                <p className="mt-2 text-[14px] leading-[22.4px] text-[#46566B]">
                  Eligible new customers and approved plans only. Annual
                  commitment applies. Standard price resumes after promotional
                  period. Taxes and excluded services may apply. Offer cannot be
                  combined with other promotions.
                </p>

                <ul className="mt-3 space-y-1.5 pl-4 text-[14px] leading-[22.4px] text-[#46566B]">
                  <li>
                    <strong className="font-bold text-[#46566B]">
                      Monthly billing:
                    </strong>{" "}
                    30% off eligible recurring software charges for the first
                    six months; standard recurring price from month 7. Annual
                    commitment retained.
                  </li>
                  <li>
                    <strong className="font-bold text-[#46566B]">
                      Annual prepaid:
                    </strong>{" "}
                    credit equal to 15% of the normal annual subscription price.
                    Year two renews at the normal annual rate unless other terms
                    apply. No discount stacking.
                  </li>
                  <li>
                    Core and Advanced are eligible subject to SKU/market
                    sign-off. Enterprise is quote-led with approval-dependent
                    offers. Implementation, advice and integration charges are
                    excluded.
                  </li>
                  <li>
                    Prices shown ($6 / $10 / $16 per employee per month) are
                    illustrative reference rates pending confirmation, in USD,
                    before taxes or excluded fees.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
