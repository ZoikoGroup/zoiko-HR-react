"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui";

const CAMPAIGN_STEPS = [
  {
    step: "1",
    date: "4–31 Jan 2027",
    description: "New Year business promotion runs",
  },
  {
    step: "2",
    date: "By 31 Jan 2027",
    description: "Request your quote",
  },
  {
    step: "3",
    date: "By 14 Feb 2027",
    description: "Approved acceptance",
  },
];

export function HolidayCampaignDatesSection() {
  return (
    <section className="bg-white py-20 lg:py-[112px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[132px]">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(161deg,#E3F7F9_0%,#FFF6D9_100%)] shadow-[0_30px_70px_rgba(11,36,64,0.22)]">
            {/* Background Photo */}
            <Image
              src="/images/holiday-sales/campaign-dates-bg.png"
              alt=""
              fill
              className="object-cover"
            />

            {/* Navy Gradient Overlay */}
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,27,49,0.96)_0%,rgba(11,36,64,0.9)_50%,rgba(11,82,144,0.7)_100%)]"
            />

            {/* Content */}
            <div className="relative z-10 px-6 py-12 sm:px-12 sm:py-16 lg:px-[60px] lg:py-[68px]">
              <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:gap-12">
                {/* Left Copy */}
                <div>
                  <p className="text-[13px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#4CC6D4]">
                    New Year business promotion
                  </p>
                  <h2 className="mt-3 text-3xl font-extrabold leading-[1.2] text-white sm:text-[36px]">
                    Key campaign dates for 2027
                  </h2>
                  <p className="mt-4 text-[16px] leading-[25.6px] text-[#C9D6E6]">
                    Plan ahead: request your quote during the promotion window
                    and confirm before the acceptance date.
                  </p>
                </div>

                {/* Right 3 Glass Cards */}
                <div className="grid gap-4 sm:grid-cols-3">
                  {CAMPAIGN_STEPS.map((item) => (
                    <div
                      key={item.step}
                      className="rounded-[18px] border border-white/16 bg-white/8 p-[21px] backdrop-blur-[6px]"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EEC33C] text-[13px] font-extrabold text-[#0B2440]">
                        {item.step}
                      </div>
                      <div className="mt-6 text-[18px] font-bold leading-[1.25] text-white">
                        {item.date}
                      </div>
                      <p className="mt-2 text-[13px] leading-[20.8px] text-[#A9BBD1]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-12 text-[13px] leading-[1.6] text-[#C9D6E6]">
                All dates subject to campaign sign-off.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
