"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Plans", href: "#plans" },
  { label: "Pricing", href: "#pricing" },
  { label: "Compare", href: "#compare" },
  { label: "Offer terms", href: "#offer-terms" },
];

export function HolidayHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E6EAF0]/70 bg-white/92 backdrop-blur-[10px]">
      <div className="mx-auto flex h-[85px] w-full max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 xl:px-[88px]">
        {/* Left: Logo + Seasonal Promo Badge */}
        <div className="flex items-center gap-4">
          <Link href="/" className="flex shrink-0 items-center">
            <Image
              src="/images/holiday-sales/zoiko-logo-header.png"
              alt="Zoiko HR"
              width={199}
              height={34}
              priority
              className="h-[34px] w-auto"
            />
          </Link>

          <div className="hidden items-center gap-2.5 rounded-full border border-[#E6EAF0] bg-white py-[9px] pl-[9px] pr-4 shadow-[0_4px_14px_rgba(18,34,56,0.06)] 2xl:flex">
            <Image
              src="/images/holiday-sales/icons/header-promo-badge.svg"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 shrink-0"
            />
            <span className="whitespace-nowrap text-[13px] font-bold leading-[1.6] text-[#122238]">
              New Year promotion · 4–31 Jan 2027
            </span>
          </div>
        </div>

        {/* Center: Primary Navigation */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-[15px] font-semibold leading-[1.6] text-[#122238] transition-colors hover:text-[#0B5290]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#quote-form"
            className="inline-flex h-[46px] items-center justify-center whitespace-nowrap rounded-full border-2 border-[#E6EAF0] bg-white px-6 text-[15px] font-bold text-[#0B5290] transition-all hover:border-[#0B5290]"
          >
            Request a quote
          </a>
          <a
            href="#pricing"
            className="inline-flex h-[46px] items-center justify-center whitespace-nowrap rounded-full bg-[linear-gradient(180deg,#F5CF52_0%,#EEC33C_100%)] px-[22px] text-[15px] font-bold text-[#0B2440] shadow-[0_12px_26px_rgba(238,195,60,0.45)] transition-transform hover:-translate-y-0.5"
          >
            See pricing
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6EAF0] text-[#122238] md:hidden"
        >
          <span className="sr-only">Menu</span>
          <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5">
            {mobileOpen ? (
              <path
                d="M5 5L15 15M15 5L5 15"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M3.5 6H16.5M3.5 10H16.5M3.5 14H16.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E6EAF0] bg-white px-5 py-4 md:hidden">
          <div className="mb-3 flex items-center gap-2.5 rounded-full border border-[#E6EAF0] bg-[#FBFCFE] px-3 py-2">
            <Image
              src="/images/holiday-sales/icons/header-promo-badge.svg"
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 shrink-0"
            />
            <span className="text-[12.5px] font-bold text-[#122238]">
              New Year promotion · 4–31 Jan 2027
            </span>
          </div>
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-[15px] font-semibold text-[#122238] hover:bg-[#F6F8FB]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5">
            <a
              href="#quote-form"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-[44px] items-center justify-center rounded-full border-2 border-[#E6EAF0] bg-white text-[14px] font-bold text-[#0B5290]"
            >
              Request a quote
            </a>
            <a
              href="#pricing"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-[44px] items-center justify-center rounded-full bg-[linear-gradient(180deg,#F5CF52_0%,#EEC33C_100%)] text-[14px] font-bold text-[#0B2440] shadow-[0_10px_20px_rgba(238,195,60,0.35)]"
            >
              See pricing
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
