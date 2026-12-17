"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui";

type CellValue = string | boolean;

type ComparisonRow = {
  label: string;
  core: CellValue;
  advanced: CellValue;
  enterprise: CellValue;
};

type ComparisonGroup = {
  group: string;
  rows: ComparisonRow[];
};

const COMPARISON_GROUPS: ComparisonGroup[] = [
  {
    group: "Pricing & eligibility",
    rows: [
      {
        label: "Regular price / employee / month (illustrative)",
        core: "$6.00",
        advanced: "$10.00",
        enterprise: "$16.00",
      },
      {
        label: "Minimum employees",
        core: "10",
        advanced: "25",
        enterprise: "100",
      },
      {
        label: "Monthly: 30% off first 6 months",
        core: "$4.20",
        advanced: "$7.00",
        enterprise: "Quote only",
      },
      {
        label: "Yearly: first-year effective monthly (15% credit)",
        core: "$5.10",
        advanced: "$8.50",
        enterprise: "Quote only",
      },
      {
        label: "Seasonal offer eligibility",
        core: "Eligible*",
        advanced: "Eligible*",
        enterprise: "Approval-dependent",
      },
    ],
  },
  {
    group: "People & records",
    rows: [
      {
        label: "Employee records & organisation",
        core: true,
        advanced: true,
        enterprise: true,
      },
      {
        label: "Documents & HR requests",
        core: true,
        advanced: true,
        enterprise: true,
      },
      {
        label: "Leave & absence",
        core: true,
        advanced: true,
        enterprise: true,
      },
      {
        label: "Role-based access",
        core: true,
        advanced: true,
        enterprise: true,
      },
      {
        label: "Employee self-service",
        core: true,
        advanced: true,
        enterprise: true,
      },
    ],
  },
  {
    group: "Workflows & insight",
    rows: [
      {
        label: "Configurable change workflows",
        core: false,
        advanced: true,
        enterprise: true,
      },
      {
        label: "Performance & reviews",
        core: false,
        advanced: true,
        enterprise: true,
      },
      {
        label: "Reporting",
        core: false,
        advanced: true,
        enterprise: true,
      },
      {
        label: "Manager self-service",
        core: false,
        advanced: true,
        enterprise: true,
      },
    ],
  },
  {
    group: "Scale & governance",
    rows: [
      {
        label: "Multi-entity & regional setup",
        core: false,
        advanced: false,
        enterprise: true,
      },
      {
        label: "Advanced permissions",
        core: false,
        advanced: false,
        enterprise: true,
      },
      {
        label: "Audit history exports",
        core: false,
        advanced: false,
        enterprise: true,
      },
    ],
  },
  {
    group: "Support",
    rows: [
      {
        label: "Support level",
        core: "Email support",
        advanced: "Priority support",
        enterprise: "Named success manager",
      },
      {
        label: "Implementation support",
        core: false,
        advanced: false,
        enterprise: true,
      },
    ],
  },
];

function renderCell(value: CellValue) {
  if (value === true) {
    return (
      <span className="inline-flex items-center justify-center">
        <Image
          src="/images/holiday-sales/icons/table-check.svg"
          alt="Included"
          width={26}
          height={26}
          className="h-[26px] w-[26px]"
        />
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="text-[15px] font-bold text-[#B5BFCC]" aria-label="Not included">
        —
      </span>
    );
  }
  return <span className="text-[15px] text-[#46566B]">{value}</span>;
}

export function HolidayComparisonSection() {
  return (
    <section id="compare" className="bg-white py-20 lg:py-[112px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[132px]">
        <Reveal>
          <div className="mx-auto max-w-[760px] text-center">
            <div className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#EEC33C]" />
              <span className="text-[13px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#0B5290]">
                Compare plans
              </span>
            </div>

            <h2 className="mt-3 text-3xl font-extrabold leading-[1.15] tracking-[-0.015em] text-[#122238] sm:text-[40px]">
              Side-by-side{" "}
              <span
                className="inline-block px-1"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(246, 217, 120, 0) 58%, rgba(246, 217, 120, 1) 58%, rgba(246, 217, 120, 1) 92%, rgba(246, 217, 120, 0) 92%)",
                }}
              >
                plan comparison
              </span>
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-14 overflow-hidden rounded-[28px] border border-[#E6EAF0] bg-white shadow-[0_18px_40px_rgba(18,34,56,0.09)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#E6EAF0]">
                    <th className="w-[38%] bg-[#F6F8FB] px-6 py-7 align-middle text-[18px] font-semibold text-[#122238]">
                      Plan details
                    </th>
                    <th className="w-[21%] bg-[#F6F8FB] px-4 py-6 text-center align-middle">
                      <div className="text-[18px] font-extrabold text-[#122238]">
                        Core
                      </div>
                      <div className="mt-1 text-[12px] font-bold uppercase tracking-[0.1em] text-[#6B7A8F]">
                        For growing teams
                      </div>
                    </th>
                    <th className="w-[17%] bg-[#0B2440] px-4 py-6 text-center align-middle">
                      <div className="text-[18px] font-extrabold text-white">
                        Advanced
                      </div>
                      <div className="mt-1 text-[12px] font-bold uppercase tracking-[0.1em] text-[#4CC6D4]">
                        Most popular
                      </div>
                    </th>
                    <th className="w-[24%] bg-[#F6F8FB] px-4 py-6 text-center align-middle">
                      <div className="text-[18px] font-extrabold text-[#122238]">
                        Enterprise
                      </div>
                      <div className="mt-1 text-[12px] font-bold uppercase tracking-[0.1em] text-[#6B7A8F]">
                        Multi-entity &amp; global
                      </div>
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {COMPARISON_GROUPS.map((section) => (
                    <GroupRows key={section.group} section={section} />
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-5 text-[13px] leading-[1.6] text-[#6B7A8F]">
            *Core and Advanced eligibility is subject to SKU/market sign-off.
            Prices are illustrative reference rates pending confirmation.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function GroupRows({ section }: { section: ComparisonGroup }) {
  return (
    <>
      <tr className="border-b border-[#E6EAF0] bg-[#FBFCFE]">
        <td
          colSpan={4}
          className="px-6 py-3.5 text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#0B5290]"
        >
          {section.group}
        </td>
      </tr>
      {section.rows.map((row) => (
        <tr
          key={row.label}
          className="border-b border-[#E6EAF0] last:border-b-0"
        >
          <td className="px-6 py-[18px] text-[15px] font-semibold text-[#122238]">
            {row.label}
          </td>
          <td className="px-4 py-[18px] text-center">
            {renderCell(row.core)}
          </td>
          <td className="bg-[#0B5290]/[0.04] px-4 py-[18px] text-center">
            {renderCell(row.advanced)}
          </td>
          <td className="px-4 py-[18px] text-center">
            {renderCell(row.enterprise)}
          </td>
        </tr>
      ))}
    </>
  );
}
