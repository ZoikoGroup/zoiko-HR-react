"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui";

type PlanAudienceCard = {
  badge: string;
  badgeStyle: "light" | "teal";
  title: string;
  minimum: string;
  image: string;
  alt: string;
  bullets: string[];
};

const PLANS: PlanAudienceCard[] = [
  {
    badge: "For growing teams",
    badgeStyle: "light",
    title: "Zoiko HR Core",
    minimum: "Minimum 10 employees",
    image: "/images/holiday-sales/plan-core-team.png",
    alt: "Small growing team meeting",
    bullets: [
      "Employee records & organisation",
      "Leave & absence and HR requests",
      "Employee self-service, email support",
    ],
  },
  {
    badge: "Most popular",
    badgeStyle: "teal",
    title: "Zoiko HR Advanced",
    minimum: "Minimum 25 employees",
    image: "/images/holiday-sales/plan-advanced-team.png",
    alt: "HR manager working with her team",
    bullets: [
      "Everything in Core",
      "Configurable change workflows, performance & reviews",
      "Reporting, manager self-service, priority support",
    ],
  },
  {
    badge: "Multi-entity & global",
    badgeStyle: "light",
    title: "Zoiko HR Enterprise",
    minimum: "Minimum 100 employees",
    image: "/images/holiday-sales/plan-enterprise-team.png",
    alt: "Enterprise leadership meeting",
    bullets: [
      "Everything in Advanced",
      "Multi-entity & regional setup, advanced permissions",
      "Audit history exports, named success manager",
    ],
  },
];

export function HolidayPlansSection() {
  return (
    <section id="plans" className="bg-white py-20 lg:py-[110px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[132px]">
        <Reveal>
          <div className="mx-auto max-w-[760px] text-center">
            <div className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#EEC33C]" />
              <span className="text-[13px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#0B5290]">
                Choose your plan
              </span>
            </div>

            <h2 className="mt-3 text-3xl font-extrabold leading-[1.15] tracking-[-0.015em] text-[#122238] sm:text-[40px]">
              Which Zoiko HR plan{" "}
              <span
                className="inline-block px-1"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(246, 217, 120, 0) 58%, rgba(246, 217, 120, 1) 58%, rgba(246, 217, 120, 1) 92%, rgba(246, 217, 120, 0) 92%)",
                }}
              >
                fits your team?
              </span>
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-[30px] md:grid-cols-2 lg:grid-cols-3">
          {PLANS.map((plan, index) => (
            <Reveal key={plan.title} delay={0.08 * index}>
              <article className="flex h-full flex-col overflow-hidden rounded-[28px] border border-[#E6EAF0] bg-white shadow-[0_4px_14px_rgba(18,34,56,0.06)]">
                {/* Image Header */}
                <div className="relative h-[280px] w-full bg-[linear-gradient(143deg,#E3F7F9_0%,#FFF6D9_100%)]">
                  <Image
                    src={plan.image}
                    alt={plan.alt}
                    width={370}
                    height={280}
                    className="h-full w-full object-cover"
                  />
                  <span
                    className={`absolute left-[18px] top-[18px] inline-flex items-center rounded-full px-3.5 py-2 text-[12px] font-extrabold uppercase leading-none tracking-[0.08em] shadow-[0_4px_14px_rgba(18,34,56,0.06)] ${
                      plan.badgeStyle === "teal"
                        ? "bg-[#4CC6D4] text-[#081B31]"
                        : "bg-white text-[#0B5290]"
                    }`}
                  >
                    {plan.badge}
                  </span>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-[29px]">
                  <h3 className="text-[22px] font-bold leading-[1.3] text-[#122238]">
                    {plan.title}
                  </h3>

                  <div className="mt-1.5 flex items-center gap-2 text-[14px] font-semibold text-[#0B5290]">
                    <Image
                      src="/images/holiday-sales/icons/plan-employees-icon.svg"
                      alt=""
                      width={18}
                      height={18}
                      className="h-[18px] w-[18px] shrink-0"
                    />
                    <span>{plan.minimum}</span>
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {plan.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-[15px] leading-[1.6] text-[#46566B]"
                      >
                        <Image
                          src="/images/holiday-sales/icons/check-circle-teal.svg"
                          alt=""
                          width={22}
                          height={22}
                          className="mt-0.5 h-[22px] w-[22px] shrink-0"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
