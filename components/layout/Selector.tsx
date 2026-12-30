"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** The site has one region, locale and currency today, so each menu lists only that. */
export function Selector({
  label,
  value,
  icon,
  showLabel = false,
}: {
  label: string;
  value: string;
  icon?: ReactNode;
  showLabel?: boolean;
}) {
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
        {showLabel && (
          <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#a9bbd6]">{label}</span>
        )}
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
