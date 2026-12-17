"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui";

const HOW_IT_WORKS_CARDS = [
  {
    title: "Monthly billing — 30% off first 6 months",
    body: "30% off eligible recurring software charges for the first six months, then the standard recurring price from month 7. Annual commitment is retained.",
  },
  {
    title: "Annual prepaid — 15% first-year annual credit",
    body: "A credit equal to 15% of the normal annual subscription price. Year two renews at the normal annual rate unless other terms apply.",
  },
  {
    title: "Enterprise — request a quote",
    body: "Enterprise is separately scoped. Promotional rates are not applied automatically; any offer is approval-dependent.",
  },
  {
    title: "What's excluded",
    body: "Implementation, advice and integration charges are excluded. No discount stacking with other promotions.",
  },
];

export function HolidayHowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-white py-20 lg:py-[112px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[132px]">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,480px)_minmax(0,1fr)] lg:gap-16">
          {/* Left Column: Arched Photo + Floating Navy Badge */}
          <Reveal>
            <div className="relative mx-auto max-w-[460px] pb-8 lg:pb-0">
              {/* Yellow Circle behind image */}
              <div
                aria-hidden
                className="pointer-events-none absolute -left-8 top-10 hidden h-[480px] w-[480px] rounded-full bg-[#EEC33C] sm:block"
              />

              {/* Arched Image Frame */}
              <div className="relative z-10 overflow-hidden rounded-b-[28px] rounded-t-[220px] border-[8px] border-white bg-[linear-gradient(129deg,#E3F7F9_0%,#FFF6D9_100%)] shadow-[0_30px_70px_rgba(11,36,64,0.22)]">
                <Image
                  src="/images/holiday-sales/how-it-works-owner.png"
                  alt="Business owner reviewing HR plans on a laptop"
                  width={404}
                  height={504}
                  className="h-auto w-full object-cover"
                />
              </div>

              {/* Floating Dark Navy Card */}
              <div className="relative z-20 mt-4 rounded-[18px] bg-[#0B2440] p-5 shadow-[0_30px_70px_rgba(11,36,64,0.22)] sm:absolute sm:-bottom-4 sm:-right-6 sm:mt-0 sm:w-[250px]">
                <div className="text-[26px] font-bold leading-[1.1] text-[#EEC33C]">
                  30% · 15%
                </div>
                <p className="mt-2 text-[13px] leading-[1.55] text-[#C9D6E6]">
                  Two ways to save on eligible Core and Advanced plans
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Heading + 4 Offer Cards */}
          <div>
            <Reveal>
              <div className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#EEC33C]" />
                <span className="text-[13px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#0B5290]">
                  How the seasonal offer works
                </span>
              </div>

              <h2 className="mt-3 max-w-[566px] text-3xl font-extrabold leading-[1.15] tracking-[-0.015em] text-[#122238] sm:text-[40px]">
                Pick the billing that{" "}
                <span
                  className="inline-block px-1"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, rgba(246, 217, 120, 0) 58%, rgba(246, 217, 120, 1) 58%, rgba(246, 217, 120, 1) 92%, rgba(246, 217, 120, 0) 92%)",
                  }}
                >
                  suits your budget
                </span>
              </h2>
            </Reveal>

            <div className="mt-7 space-y-4">
              {HOW_IT_WORKS_CARDS.map((card, index) => (
                <Reveal key={card.title} delay={0.06 * (index + 1)}>
                  <article className="flex items-start gap-4 rounded-[16px] border border-[#E6EAF0] bg-white px-6 py-5 shadow-[0_4px_14px_rgba(18,34,56,0.06)]">
                    <Image
                      src="/images/holiday-sales/icons/how-ribbon-icon.svg"
                      alt=""
                      width={34}
                      height={22}
                      className="mt-1 h-[22px] w-[34px] shrink-0"
                    />
                    <div>
                      <h3 className="text-[16px] font-bold leading-[1.5] text-[#122238]">
                        {card.title}
                      </h3>
                      <p className="mt-1 text-[15px] leading-[1.6] text-[#46566B]">
                        {card.body}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
