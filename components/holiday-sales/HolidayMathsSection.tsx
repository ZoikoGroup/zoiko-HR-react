"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui";

const WORKED_ROWS = [
  {
    label: "Regular / mo per employee",
    core: "$6.00",
    advanced: "$10.00",
    enterprise: "$16.00",
  },
  {
    label: "Promo / mo, first 6 months",
    core: "$4.20",
    advanced: "$7.00",
    enterprise: "Quote only",
  },
  {
    label: "First-year total",
    core: "$612.00",
    advanced: "$2,550.00",
    enterprise: "Quote only",
  },
  {
    label: "First-year saved",
    core: "$108.00",
    advanced: "$450.00",
    enterprise: "Quote only",
    highlightSavings: true,
  },
  {
    label: "Normal annual renewal",
    core: "$720.00",
    advanced: "$3,000.00",
    enterprise: "$19,200",
    enterpriseNote: "illustrative baseline only",
  },
];

const FORMULA_CARDS = [
  {
    title: "Monthly promo price",
    prefix: "Base × ",
    multiplier: "0.70",
    suffix: " for months 1–6, then base from month 7",
  },
  {
    title: "First-year total",
    prefix: "Base × employees × ",
    multiplier: "10.2",
    suffix: "",
  },
  {
    title: "First-year saving",
    prefix: "Base × employees × ",
    multiplier: "1.8",
    suffix: " (15% of 12-month baseline)",
  },
  {
    title: "Annual renewal",
    prefix: "Base × employees × ",
    multiplier: "12",
    suffix: "",
  },
];

export function HolidayMathsSection() {
  return (
    <section className="bg-[#F6F8FB] py-20 lg:py-[112px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[132px]">
        <Reveal>
          <div className="mx-auto max-w-[760px] text-center">
            <div className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#EEC33C]" />
              <span className="text-[13px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#0B5290]">
                Worked examples
              </span>
            </div>

            <h2 className="mt-3 text-3xl font-extrabold leading-[1.15] tracking-[-0.015em] text-[#122238] sm:text-[40px]">
              See the numbers{" "}
              <span
                className="inline-block px-1"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(246, 217, 120, 0) 58%, rgba(246, 217, 120, 1) 58%, rgba(246, 217, 120, 1) 92%, rgba(246, 217, 120, 0) 92%)",
                }}
              >
                before you commit
              </span>
            </h2>

            <p className="mt-4 text-[17px] leading-[1.6] text-[#46566B]">
              Illustration only, based on reference prices before taxes or
              excluded fees.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid items-start gap-7 lg:grid-cols-[minmax(0,688px)_minmax(0,1fr)]">
          {/* Left: Worked Table + 2x2 Formula Cards */}
          <div>
            <Reveal delay={0.06}>
              <div className="overflow-hidden rounded-[28px] border border-[#E6EAF0] bg-white shadow-[0_18px_40px_rgba(18,34,56,0.09)]">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-[#E6EAF0]">
                        <th className="w-[38%] bg-[#F6F8FB] px-6 py-6 align-middle text-[18px] font-semibold text-[#122238]">
                          At plan minimum
                        </th>
                        <th className="w-[16%] bg-[#F6F8FB] px-3 py-6 text-center align-middle">
                          <div className="text-[18px] font-extrabold text-[#122238]">
                            Core
                          </div>
                          <div className="mt-1 text-[12px] font-bold uppercase tracking-[0.1em] text-[#6B7A8F]">
                            10 staff
                          </div>
                        </th>
                        <th className="w-[20%] bg-[#0B2440] px-3 py-6 text-center align-middle">
                          <div className="text-[18px] font-extrabold text-white">
                            Advanced
                          </div>
                          <div className="mt-1 text-[12px] font-bold uppercase tracking-[0.1em] text-[#4CC6D4]">
                            25 staff
                          </div>
                        </th>
                        <th className="w-[26%] bg-[#F6F8FB] px-3 py-6 text-center align-middle">
                          <div className="text-[18px] font-extrabold text-[#122238]">
                            Enterprise
                          </div>
                          <div className="mt-1 text-[12px] font-bold uppercase tracking-[0.1em] text-[#6B7A8F]">
                            100 staff
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {WORKED_ROWS.map((row) => (
                        <tr
                          key={row.label}
                          className="border-b border-[#E6EAF0] last:border-b-0"
                        >
                          <td className="px-6 py-[18px] text-[15px] font-semibold text-[#122238]">
                            {row.label}
                          </td>
                          <td
                            className={`px-3 py-[18px] text-center text-[15px] ${
                              row.highlightSavings
                                ? "font-bold text-[#14936B]"
                                : "text-[#46566B]"
                            }`}
                          >
                            {row.core}
                          </td>
                          <td
                            className={`bg-[#0B5290]/[0.04] px-3 py-[18px] text-center text-[15px] ${
                              row.highlightSavings
                                ? "font-bold text-[#14936B]"
                                : "text-[#46566B]"
                            }`}
                          >
                            {row.advanced}
                          </td>
                          <td className="px-3 py-[18px] text-center text-[15px] text-[#46566B]">
                            <div>{row.enterprise}</div>
                            {row.enterpriseNote && (
                              <div className="mt-1 text-[12.5px] leading-[1.35] text-[#6B7A8F]">
                                {row.enterpriseNote}
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </Reveal>

            {/* 2x2 Formula Cards */}
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {FORMULA_CARDS.map((formula, idx) => (
                <Reveal key={formula.title} delay={0.08 + idx * 0.04}>
                  <div className="h-full rounded-[14px] border border-[#E6EAF0] bg-white px-[17px] py-[15px]">
                    <div className="text-[14px] font-bold text-[#122238]">
                      {formula.title}
                    </div>
                    <p className="mt-1 text-[14px] leading-[22.4px] text-[#46566B]">
                      {formula.prefix}
                      <strong className="font-bold text-[#0B5290]">
                        {formula.multiplier}
                      </strong>
                      {formula.suffix}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right: 2 Stacked Photo Summary Cards */}
          <div className="flex flex-col gap-5">
            <Reveal delay={0.1}>
              <article className="relative h-[322px] overflow-hidden rounded-[18px] shadow-[0_18px_40px_rgba(18,34,56,0.09)]">
                <Image
                  src="/images/holiday-sales/maths-core-50.png"
                  alt="Team collaborating for Core 50 employees example"
                  fill
                  className="object-cover"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,27,49,0.25)_0%,rgba(8,27,49,0.88)_70%)]"
                />
                <div className="relative z-10 flex h-full flex-col justify-end p-6 text-white">
                  <h3 className="text-[18px] font-bold">Core · 50 employees</h3>
                  <div className="mt-3 flex flex-wrap gap-8">
                    <div>
                      <div className="text-[13px] text-[#C9D6E6]">
                        First year
                      </div>
                      <div className="mt-0.5 text-[20px] font-bold">
                        $3,060
                      </div>
                    </div>
                    <div>
                      <div className="text-[13px] text-[#C9D6E6]">You save</div>
                      <div className="mt-0.5 text-[20px] font-bold text-[#EEC33C]">
                        $540
                      </div>
                    </div>
                    <div>
                      <div className="text-[13px] text-[#C9D6E6]">Renews</div>
                      <div className="mt-0.5 text-[20px] font-bold">
                        $3,600
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.16}>
              <article className="relative h-[322px] overflow-hidden rounded-[18px] shadow-[0_18px_40px_rgba(18,34,56,0.09)]">
                <Image
                  src="/images/holiday-sales/maths-advanced-50.png"
                  alt="Team reviewing Advanced 50 employees example"
                  fill
                  className="object-cover"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,27,49,0.25)_0%,rgba(8,27,49,0.88)_70%)]"
                />
                <div className="relative z-10 flex h-full flex-col justify-end p-6 text-white">
                  <h3 className="text-[18px] font-bold">
                    Advanced · 50 employees
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-8">
                    <div>
                      <div className="text-[13px] text-[#C9D6E6]">
                        First year
                      </div>
                      <div className="mt-0.5 text-[20px] font-bold">
                        $5,100
                      </div>
                    </div>
                    <div>
                      <div className="text-[13px] text-[#C9D6E6]">You save</div>
                      <div className="mt-0.5 text-[20px] font-bold text-[#EEC33C]">
                        $900
                      </div>
                    </div>
                    <div>
                      <div className="text-[13px] text-[#C9D6E6]">Renews</div>
                      <div className="mt-0.5 text-[20px] font-bold">
                        $6,000
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
