import Link from "next/link";
import type { ReactNode } from "react";

/** Where each pricing call to action goes. There is no public self-service
 *  checkout or trial sign-up route yet, so purchase and trial intents go to Sales. */
export const PRICING_LINKS = {
  trial: "/contact-sales",
  choosePlan: "/contact-sales",
  sales: "/contact-sales",
  demo: "/book-a-demo",
  tour: "/product-tour",
  trust: "/trust-center",
  zoikoOne: "/zoiko-one",
  compare: "#compare-plans",
  billing: "#pricing-faq",
} as const;

/** Shared section heading size. */
export const headingClass =
  "text-[30px] font-semibold leading-[1.22] tracking-[-0.02em] sm:text-[38px]";

export function PricingContainer({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[1456px] px-6 lg:px-8">{children}</div>
  );
}

type CtaVariant = "primary" | "soft" | "yellow" | "outlineLight";

const ctaVariants: Record<CtaVariant, string> = {
  primary: "bg-[#315EFB] text-white hover:bg-[#2547CE]",
  soft: "bg-[#EAF2FF] text-[#102A43] hover:bg-[#D8E6FF]",
  yellow: "bg-[#EFC13B] text-[#102A43] hover:bg-[#F5CF5E]",
  outlineLight:
    "border border-white/60 text-white hover:border-white hover:bg-white/10",
};

export function PricingCta({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: CtaVariant;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-[46px] items-center justify-center rounded-lg px-6 py-2.5 text-center text-[15px] font-semibold transition-colors duration-200 ${ctaVariants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

export function ArrowLink({
  href,
  children,
  className = "text-[#315EFB]",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2.5 text-[15px] font-semibold hover:underline hover:underline-offset-4 ${className}`}
    >
      {children}
      <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
    </Link>
  );
}

function StrokeIcon({ d, className }: { d: string; className: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={`flex-none ${className}`}>
      <path
        d={d}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowIcon({ className = "h-4 w-4" }: { className?: string }) {
  return <StrokeIcon d="M2 8h12M9.5 3.5 14 8l-4.5 4.5" className={className} />;
}

export function CheckIcon({ className = "text-[#12A085]" }: { className?: string }) {
  return <StrokeIcon d="m3 8.5 3.2 3.2L13 5" className={`h-4 w-4 ${className}`} />;
}

export function ChevronIcon({ className = "" }: { className?: string }) {
  return <StrokeIcon d="m3 5.5 5 5 5-5" className={`h-4 w-4 ${className}`} />;
}
