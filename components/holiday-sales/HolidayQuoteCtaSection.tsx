"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { Reveal } from "@/components/ui";
import type {
  BillingCycle,
  PlanChoice,
  QuoteSelection,
} from "./HolidayPricingSection";

export function HolidayQuoteCtaSection() {
  const [selectedPlan, setSelectedPlan] = useState<PlanChoice>("Advanced");
  const [selectedEmployees, setSelectedEmployees] = useState<number | "">("");
  const [selectedBilling, setSelectedBilling] =
    useState<BillingCycle>("yearly");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleQuoteSelect = (event: Event) => {
      const custom = event as CustomEvent<QuoteSelection>;
      if (!custom.detail) return;
      setSelectedPlan(custom.detail.plan);
      setSelectedEmployees(custom.detail.employees);
      setSelectedBilling(custom.detail.billing);
      setSubmitted(false);
    };

    window.addEventListener("holiday-quote-select", handleQuoteSelect);
    return () =>
      window.removeEventListener("holiday-quote-select", handleQuoteSelect);
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!consent) return;
    setSubmitted(true);
  };

  const billingValue =
    selectedPlan === "Enterprise"
      ? "Enterprise — custom quote"
      : selectedBilling === "yearly"
        ? "Yearly — annual prepaid"
        : "Monthly — 30% off first 6 months";

  return (
    <section
      id="quote-form"
      className="relative overflow-hidden bg-[#EEC33C] py-20 lg:py-[100px]"
    >
      {/* Background Decorative SVG Waves */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 flex justify-center"
      >
        <Image
          src="/images/holiday-sales/icons/cta-bg-pattern.svg"
          alt=""
          width={1440}
          height={700}
          className="h-[700px] w-[1440px] max-w-none object-cover"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[132px]">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,502px)] lg:gap-16">
          {/* Left Column */}
          <div>
            <Reveal>
              <h2 className="max-w-[614px] text-3xl leading-[1.2] text-[#0B2440] sm:text-[42px]">
                <span className="font-semibold">
                  Request your Zoiko HR quote and{" "}
                </span>
                <strong className="font-extrabold">
                  plan your people operations for 2027
                </strong>
              </h2>

              <p className="mt-5 max-w-[520px] text-[17px] leading-[27.2px] text-[#4A3A05]">
                Tell us your plan and team size. Core and Advanced quotes
                reflect the seasonal offer where eligible; Enterprise offers are
                separately scoped and approval-dependent.
              </p>
            </Reveal>

            <div className="mt-9 max-w-[520px] space-y-3.5">
              <Reveal delay={0.08}>
                <div className="flex items-center gap-4 rounded-[16px] bg-white/55 px-[18px] py-3.5">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-[14px] bg-[linear-gradient(135deg,#E3F7F9_0%,#FFF6D9_100%)]">
                    <Image
                      src="/images/holiday-sales/cta-core-advanced.png"
                      alt="Core and Advanced plans"
                      width={64}
                      height={64}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-[15px] font-bold text-[#0B2440]">
                      Core &amp; Advanced
                    </div>
                    <p className="mt-0.5 text-[14px] text-[#5A4708]">
                      30% off first 6 months, or 15% first-year annual credit
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="flex items-center gap-4 rounded-[16px] bg-white/55 px-[18px] py-3.5">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-[14px] bg-[linear-gradient(135deg,#E3F7F9_0%,#FFF6D9_100%)]">
                    <Image
                      src="/images/holiday-sales/cta-enterprise.png"
                      alt="Enterprise office collaboration"
                      width={64}
                      height={64}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-[15px] font-bold text-[#0B2440]">
                      Enterprise
                    </div>
                    <p className="mt-0.5 text-[14px] text-[#5A4708]">
                      Quote-led, multi-entity &amp; regional setup
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right Column: Quote Form Card */}
          <Reveal delay={0.12} y={24}>
            <div className="relative rounded-[28px] bg-white px-6 pb-10 pt-11 shadow-[0_40px_80px_rgba(120,90,0,0.25)] sm:px-10">
              {/* Top Center Yellow Notch */}
              <div className="pointer-events-none absolute -top-[1px] left-1/2 -translate-x-1/2">
                <Image
                  src="/images/holiday-sales/icons/cta-form-notch.svg"
                  alt=""
                  width={34}
                  height={16}
                  className="h-4 w-[34px]"
                />
              </div>

              <div className="text-center">
                <h3 className="text-[22px] font-bold leading-[1.6] text-[#122238]">
                  Request a quote
                </h3>
                <p className="mt-1 text-[14px] leading-[1.6] text-[#6B7A8F]">
                  Seasonal offer for eligible new customers
                </p>
              </div>

              {submitted ? (
                <div className="mt-8 rounded-[18px] border border-[#BDEBF0] bg-[#E3F7F9] p-6 text-center">
                  <div className="text-[18px] font-bold text-[#0E6C78]">
                    Quote request received
                  </div>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#122238]">
                    Thank you, {name || "there"}. We&apos;ve logged your
                    seasonal offer inquiry for{" "}
                    <strong>Zoiko HR {selectedPlan}</strong>
                    {selectedEmployees ? ` (${selectedEmployees} employees)` : ""}
                    . Our commercial team will follow up at{" "}
                    <strong>{email}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 inline-flex h-10 items-center justify-center rounded-full bg-[#0B5290] px-6 text-[13px] font-bold text-white transition-colors hover:bg-[#094375]"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-[13px] font-bold leading-[1.6] text-[#122238]"
                    >
                      Your name
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 h-[52px] w-full rounded-full border border-[#DDE3EB] bg-[#F3F7FB] px-[23px] text-[15px] text-[#122238] placeholder-[#757575] outline-none transition-colors focus:border-[#0B5290] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-[13px] font-bold leading-[1.6] text-[#122238]"
                    >
                      Work email
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="mt-1.5 h-[52px] w-full rounded-full border border-[#DDE3EB] bg-[#F3F7FB] px-[23px] text-[15px] text-[#122238] placeholder-[#757575] outline-none transition-colors focus:border-[#0B5290] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-company"
                      className="block text-[13px] font-bold leading-[1.6] text-[#122238]"
                    >
                      Company
                    </label>
                    <input
                      id="quote-company"
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company name"
                      className="mt-1.5 h-[52px] w-full rounded-full border border-[#DDE3EB] bg-[#F3F7FB] px-[23px] text-[15px] text-[#122238] placeholder-[#757575] outline-none transition-colors focus:border-[#0B5290] focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="quote-plan"
                        className="block text-[13px] font-bold leading-[1.6] text-[#122238]"
                      >
                        Plan
                      </label>
                      <select
                        id="quote-plan"
                        value={selectedPlan}
                        onChange={(e) =>
                          setSelectedPlan(e.target.value as PlanChoice)
                        }
                        className="mt-1.5 h-[52px] w-full rounded-full border border-[#DDE3EB] bg-[#F3F7FB] px-[22px] text-[15px] text-[#122238] outline-none transition-colors focus:border-[#0B5290] focus:bg-white"
                      >
                        <option value="Core">Core</option>
                        <option value="Advanced">Advanced</option>
                        <option value="Enterprise">Enterprise</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-employees"
                        className="block text-[13px] font-bold leading-[1.6] text-[#122238]"
                      >
                        Employees
                      </label>
                      <input
                        id="quote-employees"
                        type="number"
                        min={1}
                        required
                        value={selectedEmployees}
                        onChange={(e) =>
                          setSelectedEmployees(
                            e.target.value === ""
                              ? ""
                              : Math.max(1, Number(e.target.value))
                          )
                        }
                        placeholder="e.g. 50"
                        className="mt-1.5 h-[52px] w-full rounded-full border border-[#DDE3EB] bg-[#F3F7FB] px-[23px] text-[15px] text-[#122238] placeholder-[#757575] outline-none transition-colors focus:border-[#0B5290] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-billing"
                      className="block text-[13px] font-bold leading-[1.6] text-[#122238]"
                    >
                      Billing preference
                    </label>
                    <select
                      id="quote-billing"
                      value={billingValue}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val.startsWith("Monthly")) {
                          if (selectedPlan === "Enterprise") {
                            setSelectedPlan("Advanced");
                          }
                          setSelectedBilling("monthly");
                        } else if (val.startsWith("Yearly")) {
                          if (selectedPlan === "Enterprise") {
                            setSelectedPlan("Advanced");
                          }
                          setSelectedBilling("yearly");
                        } else {
                          setSelectedPlan("Enterprise");
                        }
                      }}
                      className="mt-1.5 h-[52px] w-full rounded-full border border-[#DDE3EB] bg-[#F3F7FB] px-[22px] text-[15px] text-[#122238] outline-none transition-colors focus:border-[#0B5290] focus:bg-white"
                    >
                      <option value="Yearly — annual prepaid">
                        Yearly — annual prepaid
                      </option>
                      <option value="Monthly — 30% off first 6 months">
                        Monthly — 30% off first 6 months
                      </option>
                      <option value="Enterprise — custom quote">
                        Enterprise — custom quote
                      </option>
                    </select>
                  </div>

                  <label className="flex cursor-pointer items-start gap-2.5 pt-1 text-[13px] leading-[1.55] text-[#6B7A8F]">
                    <input
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 rounded-[2.5px] border border-[#767676] accent-[#0B5290]"
                    />
                    <span>
                      I agree to the processing of my personal data to respond
                      to this request.
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="mt-2 flex h-[56px] w-full items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(180deg,#F5CF52_0%,#EEC33C_100%)] text-[16px] font-bold text-[#0B2440] shadow-[0_12px_26px_rgba(238,195,60,0.45)] transition-transform hover:-translate-y-0.5"
                  >
                    <span>Request my quote</span>
                    <Image
                      src="/images/holiday-sales/icons/arrow-right.svg"
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5"
                    />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
