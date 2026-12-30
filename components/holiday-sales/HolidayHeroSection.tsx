"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui";

export function HolidayHeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-white py-16 lg:pb-[104px] lg:pt-[72px]"
      style={{
        backgroundImage:
          "radial-gradient(circle at 85% 20%, rgba(238, 195, 60, 0.12) 0%, rgba(238, 195, 60, 0) 60%), radial-gradient(circle at 0% 100%, rgba(76, 198, 212, 0.1) 0%, rgba(76, 198, 212, 0) 60%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[132px]">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-10">
          {/* Left Column */}
          <div>
            <Reveal>
              <div className="inline-flex items-center gap-2">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#EEC33C]" />
                <span className="text-[13px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#0B5290]">
                  Christmas 2026 / New Year 2027 seasonal offer
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="mt-5 max-w-[574px] text-4xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[#122238] sm:text-5xl lg:text-[56px]">
                Make more of your{" "}
                <span
                  className="inline-block px-1"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, rgba(246, 217, 120, 0) 58%, rgba(246, 217, 120, 1) 58%, rgba(246, 217, 120, 1) 92%, rgba(246, 217, 120, 0) 92%)",
                  }}
                >
                  people operations
                </span>{" "}
                in 2027
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-6 max-w-[490px] text-[18px] font-normal leading-[28.8px] text-[#46566B]">
                Seasonal savings on eligible Zoiko HR Core and Advanced
                subscriptions.
              </p>
            </Reveal>

            {/* Seasonal Offer Summary Card */}
            <Reveal delay={0.18}>
              <div className="mt-8 flex max-w-[520px] items-start gap-4 rounded-[18px] border border-[#E6EAF0] bg-white p-5 shadow-[0_4px_14px_rgba(18,34,56,0.06)]">
                <Image
                  src="/images/holiday-sales/icons/hero-offer-badge.svg"
                  alt=""
                  width={52}
                  height={60}
                  className="h-[60px] w-[52px] shrink-0"
                />
                <p className="text-[15px] leading-[1.6] text-[#46566B]">
                  Choose{" "}
                  <strong className="font-bold text-[#122238]">
                    30% off the first 6 months
                  </strong>{" "}
                  with monthly billing, or a{" "}
                  <strong className="font-bold text-[#122238]">
                    15% first-year annual credit
                  </strong>{" "}
                  with annual prepaid billing.
                  <br />
                  Enterprise is quote-led and separately scoped.
                </p>
              </div>
            </Reveal>

            {/* CTA Buttons */}
            <Reveal delay={0.24}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#pricing"
                  className="inline-flex h-[56px] items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(180deg,#F5CF52_0%,#EEC33C_100%)] px-[30px] text-[16px] font-bold text-[#0B2440] shadow-[0_12px_26px_rgba(238,195,60,0.45)] transition-transform hover:-translate-y-0.5"
                >
                  Calculate my price
                  <Image
                    src="/images/holiday-sales/icons/arrow-right.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5"
                  />
                </a>
                <a
                  href="#quote-form"
                  className="inline-flex h-[56px] items-center justify-center rounded-full border-2 border-[#E6EAF0] bg-white px-8 text-[16px] font-bold text-[#0B5290] transition-colors hover:border-[#0B5290]"
                >
                  Request an Enterprise quote
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Hero Image & Floating Badges */}
          <Reveal delay={0.16} y={24}>
            <div className="relative mx-auto max-w-[520px] pt-6 pb-10 lg:pt-0 lg:pb-12">
              {/* Decorative circles */}
              <div
                aria-hidden
                className="pointer-events-none absolute -left-5 -top-2.5 h-[120px] w-[120px] rounded-full bg-[#4CC6D4]/18"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -right-14 top-[90px] hidden h-[440px] w-[440px] rounded-full bg-[#EEC33C] sm:block"
              />

              {/* Framed photo */}
              <div className="relative z-10 overflow-hidden rounded-[28px] border-[8px] border-white bg-[linear-gradient(141deg,#E3F7F9_0%,#FFF6D9_100%)] shadow-[0_30px_70px_rgba(11,36,64,0.22)]">
                <Image
                  src="/images/holiday-sales/hero-team.png"
                  alt="HR team collaborating around laptops"
                  width={504}
                  height={404}
                  priority
                  className="h-auto w-full object-cover"
                />
              </div>

              {/* Floating badge 1: Top right */}
              <div className="relative z-20 mt-4 flex items-center gap-3 rounded-[16px] bg-white py-3.5 pl-[18px] pr-5 shadow-[0_18px_40px_rgba(18,34,56,0.09)] sm:absolute sm:-top-10 sm:right-0 sm:mt-0 sm:w-[279px]">
                <Image
                  src="/images/holiday-sales/icons/hero-badge-monthly.svg"
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10 shrink-0"
                />
                <div>
                  <div className="text-[14px] font-semibold leading-[1.3] text-[#122238]">
                    30% off first 6 months
                  </div>
                  <div className="mt-0.5 text-[12px] font-medium leading-[1.4] text-[#6B7A8F]">
                    Monthly billing · Core &amp; Advanced
                  </div>
                </div>
              </div>

              {/* Floating badge 2: Bottom left */}
              <div className="relative z-20 mt-3 flex items-center gap-3 rounded-[16px] bg-white py-3.5 pl-[18px] pr-5 shadow-[0_18px_40px_rgba(18,34,56,0.09)] sm:absolute sm:-left-10 sm:bottom-0 sm:mt-0 sm:w-[283px]">
                <Image
                  src="/images/holiday-sales/icons/hero-badge-annual.svg"
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10 shrink-0"
                />
                <div>
                  <div className="text-[14px] font-semibold leading-[1.3] text-[#122238]">
                    15% first-year annual credit
                  </div>
                  <div className="mt-0.5 text-[12px] font-medium leading-[1.4] text-[#6B7A8F]">
                    Annual prepaid · Core &amp; Advanced
                  </div>
                </div>
              </div>

              {/* Floating badge 3: Bottom right */}
              <div className="relative z-20 mt-3 flex items-center gap-3 rounded-[16px] bg-white py-3.5 pl-[18px] pr-5 shadow-[0_18px_40px_rgba(18,34,56,0.09)] sm:absolute sm:-bottom-11 sm:right-6 sm:mt-0 sm:w-[255px]">
                <Image
                  src="/images/holiday-sales/icons/hero-badge-employees.svg"
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10 shrink-0"
                />
                <div>
                  <div className="text-[14px] font-semibold leading-[1.3] text-[#122238]">
                    Plans from 10 employees
                  </div>
                  <div className="mt-0.5 text-[12px] font-medium leading-[1.4] text-[#6B7A8F]">
                    Core minimum
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
