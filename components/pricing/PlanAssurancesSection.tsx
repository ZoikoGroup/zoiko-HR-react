import type { ReactNode } from "react";
import { PricingContainer } from "./shared";

const ASSURANCES: { title: string; text: string; icon: ReactNode }[] = [
  {
    title: "Records",
    text: "Your people records stay protected at every paid tier.",
    icon: (
      <>
        <rect x="3" y="2.5" width="14" height="15" rx="2" />
        <circle cx="10" cy="8.5" r="2.2" />
        <path d="M6.3 14.5a3.9 3.9 0 0 1 7.4 0" />
      </>
    ),
  },
  {
    title: "Security",
    text: "Baseline security and MFA are not premium features.",
    icon: (
      <>
        <path d="M10 2 3.5 4.5v5c0 4 2.7 7 6.5 8.5 3.8-1.5 6.5-4.5 6.5-8.5v-5z" />
        <path d="m7.2 9.8 2 2 3.6-3.7" />
      </>
    ),
  },
  {
    title: "Billing clarity",
    text: "One active-employee meter. No separate admin-seat or platform fee.",
    icon: (
      <>
        <path d="M4 2.5h12v15L14 16l-2 1.5-2-1.5-2 1.5L6 16l-2 1.5z" />
        <path d="M7 6.5h6M7 10h6" />
      </>
    ),
  },
  {
    title: "Plan changes",
    text: "Change plans with an impact preview — not destructive data loss.",
    icon: <path d="M2.5 6.5h15M14 3l3.5 3.5L14 10M17.5 13.5h-15M6 10l-3.5 3.5L6 17" />,
  },
];

export function PlanAssurancesSection() {
  return (
    <section className="border-t border-[#E2E7EF] bg-white py-11">
      <PricingContainer>
        <ul className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {ASSURANCES.map(({ title, text, icon }) => (
            <li key={title} className="flex gap-4">
              <span className="flex h-[42px] w-[42px] flex-none items-center justify-center rounded-[10px] bg-[#EAF2FF] text-[#0048DF]">
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                  className="h-5 w-5"
                >
                  {icon}
                </svg>
              </span>
              <div>
                <p className="text-[17px] font-semibold leading-6 text-[#102A43]">{title}</p>
                <p className="mt-0.5 max-w-[262px] text-[15px] leading-[22px] text-[#42526B]">
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </PricingContainer>
    </section>
  );
}
