"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui";

type FeatureCard = {
  title: string;
  image: string;
  alt: string;
  icon: string;
  plans: { name: "Core" | "Advanced" | "Enterprise"; included: boolean }[];
};

const FEATURES: FeatureCard[] = [
  {
    title: "Employee records & organisation",
    image: "/images/holiday-sales/feature-employee-records.png",
    alt: "Organised employee records on a desk",
    icon: "/images/holiday-sales/icons/feature-employee-records-icon.svg",
    plans: [
      { name: "Core", included: true },
      { name: "Advanced", included: true },
      { name: "Enterprise", included: true },
    ],
  },
  {
    title: "Documents & HR requests",
    image: "/images/holiday-sales/feature-documents-requests.png",
    alt: "HR documents and forms",
    icon: "/images/holiday-sales/icons/feature-documents-icon.svg",
    plans: [
      { name: "Core", included: true },
      { name: "Advanced", included: true },
      { name: "Enterprise", included: true },
    ],
  },
  {
    title: "Leave & absence",
    image: "/images/holiday-sales/feature-leave-absence.png",
    alt: "Calendar for planning leave",
    icon: "/images/holiday-sales/icons/feature-leave-icon.svg",
    plans: [
      { name: "Core", included: true },
      { name: "Advanced", included: true },
      { name: "Enterprise", included: true },
    ],
  },
  {
    title: "Performance & reviews",
    image: "/images/holiday-sales/feature-performance-reviews.png",
    alt: "Team in a performance review workshop",
    icon: "/images/holiday-sales/icons/feature-performance-icon.svg",
    plans: [
      { name: "Core", included: false },
      { name: "Advanced", included: true },
      { name: "Enterprise", included: true },
    ],
  },
  {
    title: "Reporting",
    image: "/images/holiday-sales/feature-reporting.png",
    alt: "Reporting dashboard on a laptop",
    icon: "/images/holiday-sales/icons/feature-reporting-icon.svg",
    plans: [
      { name: "Core", included: false },
      { name: "Advanced", included: true },
      { name: "Enterprise", included: true },
    ],
  },
  {
    title: "Multi-entity & regional setup",
    image: "/images/holiday-sales/feature-multi-entity.png",
    alt: "Global network representing multi-entity setup",
    icon: "/images/holiday-sales/icons/feature-multi-entity-icon.svg",
    plans: [
      { name: "Core", included: false },
      { name: "Advanced", included: false },
      { name: "Enterprise", included: true },
    ],
  },
];

export function HolidayFeaturesSection() {
  return (
    <section
      id="features"
      className="bg-[linear-gradient(180deg,#FFFFFF_0%,#F6F8FB_100%)] py-20 lg:py-[112px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[132px]">
        {/* Section Heading */}
        <Reveal>
          <div className="mx-auto max-w-[760px] text-center">
            <div className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#EEC33C]" />
              <span className="text-[13px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#0B5290]">
                What&apos;s included
              </span>
            </div>

            <h2 className="mt-3 text-3xl font-extrabold leading-[1.15] tracking-[-0.015em] text-[#122238] sm:text-[40px]">
              Everything your HR team runs on,{" "}
              <span
                className="inline-block px-1"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(246, 217, 120, 0) 58%, rgba(246, 217, 120, 1) 58%, rgba(246, 217, 120, 1) 92%, rgba(246, 217, 120, 0) 92%)",
                }}
              >
                in one place
              </span>
            </h2>

            <p className="mt-4 text-[17px] leading-[1.6] text-[#46566B]">
              Each capability below is part of a Zoiko HR plan. Tags show which
              plans include it.
            </p>
          </div>
        </Reveal>

        {/* 6 Feature Cards */}
        <div className="mt-14 grid gap-[30px] md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((card, index) => (
            <Reveal key={card.title} delay={0.05 * index}>
              <article className="relative flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E6EAF0] bg-white pb-7 shadow-[0_4px_14px_rgba(18,34,56,0.06)] transition-transform duration-200 hover:-translate-y-1">
                {/* Header Photo */}
                <div className="relative h-[190px] w-full bg-[linear-gradient(153deg,#E3F7F9_0%,#FFF6D9_100%)]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    width={370}
                    height={190}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Overlapping Gold Icon Badge (108x108 SVG with baked shadow around 56x56 rect at y=14) */}
                <div className="pointer-events-none relative -mt-[42px] flex justify-center">
                  <Image
                    src={card.icon}
                    alt=""
                    width={108}
                    height={108}
                    className="h-[108px] w-[108px]"
                  />
                </div>

                {/* Title & Plan Pills */}
                <div className="-mt-[32px] px-6 text-center">
                  <h3 className="text-[19px] font-bold leading-[1.3] text-[#122238]">
                    {card.title}
                  </h3>

                  <div className="mt-3.5 flex flex-wrap items-center justify-center gap-1.5">
                    {card.plans.map((plan) => (
                      <span
                        key={plan.name}
                        className={`inline-flex items-center justify-center rounded-full border px-3 py-1.5 text-[12px] font-bold leading-[1.2] ${
                          plan.included
                            ? "border-[#BDEBF0] bg-[#E3F7F9] text-[#0E6C78]"
                            : "border-[#E6EAF0] bg-[#F6F8FB] text-[#0B5290]"
                        }`}
                      >
                        {plan.name}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Bottom CTA */}
        <Reveal delay={0.18}>
          <div className="mt-14 flex justify-center">
            <a
              href="#pricing"
              className="inline-flex h-[56px] items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(180deg,#F5CF52_0%,#EEC33C_100%)] px-[30px] text-[16px] font-bold text-[#0B2440] shadow-[0_12px_26px_rgba(238,195,60,0.45)] transition-transform hover:-translate-y-0.5"
            >
              Compare plan pricing
              <Image
                src="/images/holiday-sales/icons/arrow-right.svg"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
