"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="h-5 w-5 shrink-0"
    >
      {children}
    </svg>
  );
}

const GLOBE = (
  <Icon>
    <circle cx="12" cy="12" r="9.5" />
    <ellipse cx="12" cy="12" rx="4.5" ry="9.5" />
    <path d="M2.5 12h19M4 7h16M4 17h16" />
  </Icon>
);

/** The site has one locale and one currency today, so each menu lists only that. */
function Selector({ label, value, icon }: { label: string; value: string; icon?: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const close = (event: Event) => {
      const el = ref.current;
      if (!el?.open) return;
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !el.contains(event.target as Node)) {
        el.open = false;
      }
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  return (
    <details ref={ref} className="group relative">
      <summary
        aria-label={`${label}: ${value}`}
        className="flex cursor-pointer list-none items-center gap-2 transition-colors hover:text-[#12e6f5] [&::-webkit-details-marker]:hidden"
      >
        {icon}
        {value}
        <svg viewBox="0 0 20 20" fill="none" aria-hidden className="h-4 w-4 transition-transform group-open:rotate-180">
          <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <div className="absolute right-0 top-full z-10 mt-2 whitespace-nowrap rounded-lg bg-white px-4 py-2.5 font-medium text-ink shadow-xl">
        {value} <span aria-hidden className="ml-2 text-primary">✓</span>
      </div>
    </details>
  );
}

export function TopBar() {
  const linkClass = "flex items-center gap-2 transition-colors hover:text-[#12e6f5]";
  const divider = <span aria-hidden className="hidden h-5 w-px bg-white/30 lg:block" />;

  return (
    <div className="relative z-[60] bg-[#03143a] text-sm text-white">
      <div className="mx-auto flex h-11 w-full max-w-[1720px] items-center justify-center gap-6 px-6 md:justify-between lg:px-10 xl:px-14">
        <p className="hidden items-center gap-2.5 md:flex">
          {GLOBE}
          <span className="lg:hidden xl:inline">Global HR Platform for Modern, Compliant and Growing Businesses</span>
          <span className="hidden lg:inline xl:hidden">Global HR Platform</span>
        </p>
        <div className="flex items-center gap-6">
          <Link href="/contact-support" className={linkClass}>
            <Icon>
              <path d="M4 14v-2a8 8 0 0 1 16 0v2M4 13h3v6H5.5a1.5 1.5 0 0 1-1.5-1.5zM20 13h-3v6h1.5a1.5 1.5 0 0 0 1.5-1.5zM18.5 19c0 2-2 2.5-5 2.5" />
            </Icon>
            Support
          </Link>
          <Link href="/contact-sales" className={linkClass}>
            <Icon>
              <path d="M5 4h14a2.5 2.5 0 0 1 2.5 2.5v7A2.5 2.5 0 0 1 19 16h-6l-5 4.5V16H5a2.5 2.5 0 0 1-2.5-2.5v-7A2.5 2.5 0 0 1 5 4zM8 10h.01M12 10h.01M16 10h.01" />
            </Icon>
            Contact Sales
          </Link>
          {divider}
          <div className="hidden lg:block">
            <Selector label="Language" value="English (US)" icon={GLOBE} />
          </div>
          {divider}
          <div className="hidden lg:block">
            <Selector label="Currency" value="USD" />
          </div>
          {divider}
          <Link href="https://app.zoikohr.com" className={`${linkClass} max-lg:hidden`}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-5 w-5">
              <circle cx="12" cy="7.5" r="4.5" />
              <path d="M3 21a9 7.5 0 0 1 18 0z" />
            </svg>
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
