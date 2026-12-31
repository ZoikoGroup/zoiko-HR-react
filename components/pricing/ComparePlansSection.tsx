"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui";
import { PLANS } from "./plans";
import { CheckIcon, ChevronIcon, PricingContainer, headingClass } from "./shared";

/** Values in PLANS order: Essentials, Growth, Scale, Enterprise. */
type Row = { capability: string; values: [string, string, string, string] };

const INC = "Included";
const NONE = "—";

const KEY_DIFFERENCES: Row[] = [
  { capability: "Monthly list", values: ["$6", "$12", "$18", "Custom"] },
  { capability: "Annual prepaid", values: ["$60/employee", "$120/employee", "$180/employee", "Contracted"] },
  { capability: "Active legal entities", values: ["1", "Up to 5", "Up to 20", "Contracted"] },
  { capability: "Lifecycle automation", values: [NONE, INC, "Advanced", "Advanced"] },
  { capability: "Performance", values: [NONE, INC, INC, INC] },
  { capability: "Custom reports/dashboards", values: [NONE, INC, INC, INC] },
  { capability: "Cross-entity analytics", values: [NONE, "Summary", "Advanced", "Governed"] },
  { capability: "API read", values: [NONE, "Limited", "Full", "Full + extensions"] },
  { capability: "API write / webhooks", values: [NONE, NONE, INC, INC] },
  { capability: "SAML/OIDC SSO", values: [NONE, NONE, INC, INC] },
  { capability: "SCIM / multiple IdPs", values: [NONE, NONE, NONE, "Contracted"] },
  { capability: "Sandbox", values: [NONE, NONE, NONE, "Contracted"] },
  { capability: "Support", values: ["Standard", "Priority", "Premium", "Contracted SLA"] },
];

/**
 * TODO: the design only shows the rows for "Core HR & Organization". The other
 * areas stay closed (not expandable) until their approved rows are added here.
 */
const FULL_COMPARISON: { area: string; rows: Row[] }[] = [
  {
    area: "Core HR & Organization",
    rows: [
      { capability: "Employee records / effective-dated changes", values: [INC, INC, INC, INC] },
      { capability: "Directory / org chart / self-service / mobile", values: [INC, INC, INC, INC] },
      { capability: "Active legal entities", values: ["1", "Up to 5", "Up to 20", "Contracted"] },
      { capability: "Jobs / position management", values: ["Jobs standard", "Advanced jobs + positions", "Advanced + governance", "Contracted governance"] },
      { capability: "Custom fields", values: ["Standard set", "Expanded", "Advanced", "Contracted"] },
    ],
  },
  { area: "Lifecycle & Leave", rows: [] },
  { area: "Documents", rows: [] },
  { area: "Workflows & Approvals", rows: [] },
  { area: "Performance", rows: [] },
  { area: "Reporting & Analytics", rows: [] },
  { area: "AI Assistance", rows: [] },
  { area: "Integrations & API", rows: [] },
  { area: "Identity & Security", rows: [] },
  { area: "Implementation & Support", rows: [] },
];

const EXPANDABLE_AREAS = FULL_COMPARISON.filter((a) => a.rows.length).map((a) => a.area);

const LEGEND = [
  { term: "Included", text: "Part of the plan price." },
  { term: "Limited", text: "Available within a set scope or quota." },
  { term: "Separate service", text: "Scoped and priced outside the plan." },
  { term: "Contracted", text: "Defined in an Enterprise agreement." },
];

function TableHead({ inset = false }: { inset?: boolean }) {
  return (
    <>
      <colgroup>
        <col className="w-[30%]" />
        <col span={4} className="w-[17.5%]" />
      </colgroup>
      <thead>
        <tr className="border-b-2 border-[#102A43]">
          <th scope="col" className={`py-4 text-sm font-medium text-[#5A687E] ${inset ? "pl-5" : ""}`}>
            Capability
          </th>
          {PLANS.map((plan) => (
            <th
              key={plan.id}
              scope="col"
              className={`font-heading px-5 py-4 text-[17px] font-semibold leading-[22px] text-[#102A43] ${
                plan.id === "growth" ? "bg-[#EAF2FF]" : ""
              }`}
            >
              {plan.name}
            </th>
          ))}
        </tr>
      </thead>
    </>
  );
}

function CellValue({ value }: { value: string }) {
  if (value === INC) {
    return (
      <span className="flex items-center gap-2">
        <CheckIcon />
        {value}
      </span>
    );
  }
  if (value === NONE) {
    return (
      <>
        <span aria-hidden>{NONE}</span>
        <span className="sr-only">Not included</span>
      </>
    );
  }
  return value;
}

function CapabilityRow({ row, inset = false }: { row: Row; inset?: boolean }) {
  return (
    <tr className="border-b border-[#E2E7EF]">
      <th
        scope="row"
        className={`py-3.5 pr-4 text-[15px] font-medium leading-[22px] text-[#172033] ${inset ? "pl-5" : ""}`}
      >
        {row.capability}
      </th>
      {PLANS.map((plan, i) => (
        <td
          key={plan.id}
          className={`px-5 py-3.5 text-[15px] leading-[22px] text-[#42526B] ${
            plan.id === "growth" ? "bg-[#EAF2FF]" : ""
          }`}
        >
          <CellValue value={row.values[i]} />
        </td>
      ))}
    </tr>
  );
}

const tableClass = "w-full min-w-[860px] table-fixed border-collapse text-left";
// `relative` keeps the absolutely positioned sr-only text inside the scroller.
const scrollerClass = "relative overflow-x-auto";
const toolbarButtonClass =
  "h-10 cursor-pointer rounded-lg border border-[#E0E6ED] bg-white px-4 text-sm font-semibold text-[#102A43] transition-colors hover:border-[#315EFB]";

export function ComparePlansSection() {
  const [openAreas, setOpenAreas] = useState(["Core HR & Organization"]);
  const [differencesOnly, setDifferencesOnly] = useState(false);

  const toggleArea = (area: string) =>
    setOpenAreas((current) =>
      current.includes(area) ? current.filter((a) => a !== area) : [...current, area]
    );

  return (
    <section id="compare-plans" className="scroll-mt-20 bg-white py-16 lg:py-24">
      <PricingContainer>
        <Reveal>
          <h2 className={`${headingClass} text-[#102A43]`}>Compare Zoiko HR plans</h2>
          <p className="mt-3 text-[17px] leading-[27px] text-[#42526B]">
            Start with the differences that usually decide the plan, then open
            the full list by area.
          </p>
        </Reveal>

        <div role="region" aria-label="Key plan differences" tabIndex={0} className={`mt-11 ${scrollerClass}`}>
          <table className={tableClass}>
            <TableHead />
            <tbody>
              {KEY_DIFFERENCES.map((row) => (
                <CapabilityRow key={row.capability} row={row} />
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-[22px] font-semibold tracking-[-0.01em] text-[#102A43]">
            Full comparison
          </h3>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              role="switch"
              aria-checked={differencesOnly}
              onClick={() => setDifferencesOnly((v) => !v)}
              className="mr-2.5 flex cursor-pointer items-center gap-2.5 text-[15px] font-medium text-[#172033]"
            >
              <span
                aria-hidden
                className={`flex h-6 w-[42px] items-center rounded-full p-[3px] transition-colors ${
                  differencesOnly ? "bg-[#315EFB]" : "bg-[#8794AC]"
                }`}
              >
                <span
                  className={`h-[18px] w-[18px] rounded-full bg-white transition-transform ${
                    differencesOnly ? "translate-x-[18px]" : ""
                  }`}
                />
              </span>
              Show differences only
            </button>
            <button type="button" className={toolbarButtonClass} onClick={() => setOpenAreas(EXPANDABLE_AREAS)}>
              Expand all
            </button>
            <button type="button" className={toolbarButtonClass} onClick={() => setOpenAreas([])}>
              Collapse all
            </button>
          </div>
        </div>

        <div role="region" aria-label="Full plan comparison" tabIndex={0} className={`mt-3 ${scrollerClass}`}>
          <table className={tableClass}>
            <TableHead inset />
            {FULL_COMPARISON.map(({ area, rows }) => {
              const open = openAreas.includes(area);
              const visibleRows = differencesOnly
                ? rows.filter((row) => new Set(row.values).size > 1)
                : rows;
              return (
                <tbody key={area}>
                  <tr className="border-b border-[#E2E7EF] bg-[#F5F7FA]">
                    <th scope="rowgroup" colSpan={5} className="p-0">
                      <button
                        type="button"
                        aria-expanded={open}
                        disabled={rows.length === 0}
                        onClick={() => toggleArea(area)}
                        className="flex w-full items-center justify-between px-5 py-4 text-left text-base font-semibold text-[#102A43] enabled:cursor-pointer enabled:hover:bg-[#EDF1F6]"
                      >
                        {area}
                        <ChevronIcon className={`transition-transform ${open ? "rotate-180" : ""}`} />
                      </button>
                    </th>
                  </tr>
                  {open &&
                    visibleRows.map((row) => (
                      <CapabilityRow key={row.capability} row={row} inset />
                    ))}
                </tbody>
              );
            })}
          </table>
        </div>

        <dl className="mt-7 grid gap-5 text-sm leading-[21px] sm:grid-cols-2 lg:grid-cols-4">
          {LEGEND.map(({ term, text }) => (
            <div key={term}>
              <dt className="font-semibold text-[#102A43]">{term}</dt>
              <dd className="text-[#42526B]">{text}</dd>
            </div>
          ))}
        </dl>
      </PricingContainer>
    </section>
  );
}
