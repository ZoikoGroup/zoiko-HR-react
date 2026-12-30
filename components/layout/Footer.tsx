import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Selector } from "./Selector";

const FOOTER_COLUMNS: { title: string; icon: string; links: string[] }[] = [
  {
    title: "Platform",
    icon: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM17 14v6M14 17h6",
    links: [
      "Platform Overview",
      "Core HR",
      "Global HR Management",
      "Employee Records",
      "Onboarding & Lifecycle",
      "Workflows & Approvals",
      "Integrations",
      "Pricing",
    ],
  },
  {
    title: "Solutions",
    icon: "M3 8h18v11H3zM9 8V5h6v3M3 13h18M12 12v2",
    links: [
      "Solutions Overview",
      "Growing Businesses",
      "Mid-Market Organizations",
      "Global Organizations",
      "Multi-Entity Enterprises",
      "HR Teams",
      "Connect HR, Time & Payroll",
    ],
  },
  {
    title: "Resources",
    icon: "M12 6.5C10 5 7 4.5 3 4.5v14c4 0 7 .5 9 2 2-1.5 5-2 9-2v-14c-4 0-7 .5-9 2zM12 6.5v14",
    links: [
      "Resource Center",
      "Product Tour",
      "HR Guides",
      "Blog",
      "Customer Stories",
      "Implementation Guide",
      "Compare Zoiko HR",
      "FAQ",
    ],
  },
  {
    title: "Company",
    icon: "M5 21V3h9v18M14 9h5v12M3 21h18M8 7h3M8 11h3M8 15h3M16.5 13v0M16.5 17v0",
    links: [
      "About Zoiko HR",
      "Leadership",
      "About Zoiko Group",
      "Careers",
      "Partners",
      "Newsroom",
    ],
  },
  {
    title: "Support",
    icon: "M4 15v-3a8 8 0 0 1 16 0v3M4 13h3v6H5.5A1.5 1.5 0 0 1 4 17.5zM20 13h-3v6h1.5a1.5 1.5 0 0 0 1.5-1.5zM18.5 19c0 1.5-2 2.5-5 2.5",
    links: [
      "Help Center",
      "Documentation",
      "Administrator Guide",
      "Developer Documentation",
      "Product Updates",
      "Service Status",
      "Contact Support",
    ],
  },
  {
    title: "Legal & Trust",
    icon: "M12 2.5l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6zM8.5 12l2.5 2.5 4.5-5",
    links: [
      "Trust Center",
      "Security & Privacy",
      "AI Governance",
      "Accessibility",
      "Data Processing Addendum",
      "Subprocessors",
      "Security Reporting",
    ],
  },
  {
    title: "Connect",
    icon: "M4 4h16v13H8l-4 4zM8 10.5h.01M12 10.5h.01M16 10.5h.01",
    links: [
      "Contact Us",
      "Contact Sales",
      "Contact Support",
      "Partner With Us",
      "Media Inquiries",
      "LinkedIn",
      "YouTube",
    ],
  },
];

const LEGAL_LINKS = [
  "Privacy Notice",
  "Cookie Notice",
  "Terms of Service",
  "Acceptable Use Policy",
  "Legal Notices",
  "Sitemap",
  "Cookie Settings",
];

function slugify(label: string) {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const FOOTER_LINK_OVERRIDES: Record<string, string> = {
  "Platform Overview": "/platform",
  "Core HR": "/core-hr",
  "Global HR Management": "/global-hr-management",
  "Onboarding & Lifecycle": "/onboarding-lifecycle",
  "Connect HR, Time & Payroll": "/connect-hr",
  "About Zoiko Group": "/about-zoiko-group",
  FAQ: "/resources/faq",
  "Solutions Overview": "/solutions",
  "Mid-Market Organizations": "/mid-market",
  "About Zoiko HR": "/about",
  Careers: "/careers",
  "Compare Zoiko HR": "/compare-hr",
  Newsroom: "/press-newsrooms",
  "Implementation Guide": "/implementation-guide",
  LinkedIn: "https://www.linkedin.com/company/zoikohr",
  YouTube: "https://www.youtube.com/@ZoikoHR",
};

const HEADQUARTERS: { title: string; lines: string[] }[] = [
  {
    title: "Headquarters — USA",
    lines: ["1401 21st Street, Suite R", "Sacramento, CA 95811", "United States of America"],
  },
  {
    title: "European Headquarters",
    lines: ["167–169 Great Portland Street", "5th Floor", "London W1W 5PF", "United Kingdom"],
  },
  {
    title: "Pan-Asian Headquarters",
    lines: [
      "No. 17, 2nd Floor, 7th Main Road",
      "II Stage, Hoysala Nagar, Indiranagar",
      "Bengaluru North, Bengaluru, Karnataka 560038",
      "India",
    ],
  },
  {
    title: "Pan-African Headquarters",
    lines: ["9th Floor, 5th Street", "Sandhurst, Sandton", "Johannesburg, Gauteng 2196", "South Africa"],
  },
];

/** An entry without an href renders as a plain icon until its URL is supplied. */
const SOCIAL_LINKS: { label: string; href?: string; icon: ReactNode }[] = [
  {
    label: "X",
    href: "https://x.com/ZoikoHR",
    icon: <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/zoikohr",
    icon: <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/zoikohr/",
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </g>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@ZoikoHR",
    icon: <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/zoikohr/",
    icon: (
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z" />
    ),
  },
  {
    label: "Slack",
    icon: (
      <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z" />
    ),
  },
];

const LINK_CLASS = "transition-colors duration-150 hover:text-[#2fd0e4]";

/** Top edge of the footer, drawn in a 1440×20 box and stretched to full width. */
const WAVE = "M0 6C240-4 480 4 720 11S1200 22 1440 2";
const WAVE_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 20" preserveAspectRatio="none"><path d="${WAVE}V20H0z"/></svg>`
)}") 0 0 / 100% 20px no-repeat, linear-gradient(#000 0 0) 0 19px / 100% calc(100% - 19px) no-repeat`;

function FooterLink({ label }: { label: string }) {
  const href = FOOTER_LINK_OVERRIDES[label] ?? `/${slugify(label)}`;

  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
        {label} <span aria-hidden className="text-[10px] leading-none text-[#a9bbd6]">↗</span>
      </a>
    );
  }
  return (
    <Link href={href} className={LINK_CLASS}>
      {label}
    </Link>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const divider = <span aria-hidden className="h-6 w-px bg-white/15 max-sm:hidden" />;

  return (
    <footer className="relative text-white">
      {/* Background rises 20px over the page so the wave reveals whatever is above */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-5 bottom-0 bg-[radial-gradient(ellipse_75%_60%_at_100%_0%,#0b3c91_0%,transparent_100%),linear-gradient(180deg,#04276a_0%,#031c4c_45%,#02122f_100%)]"
        style={{ mask: WAVE_MASK, WebkitMask: WAVE_MASK }}
      />
      <svg
        aria-hidden
        viewBox="0 0 1440 20"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -top-5 h-5 w-full overflow-visible"
      >
        <defs>
          <linearGradient id="footer-wave" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1440" y2="0">
            <stop offset="0" stopColor="#2fd0e4" stopOpacity="0" />
            <stop offset="0.15" stopColor="#2fd0e4" />
            <stop offset="0.5" stopColor="#2fd0e4" />
            <stop offset="0.8" stopColor="#f5b916" />
            <stop offset="1" stopColor="#f5b916" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <path d={WAVE} fill="none" stroke="url(#footer-wave)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="relative mx-auto w-full max-w-[1360px] divide-y divide-white/15 px-6 pb-10 pt-8 lg:px-10">
        {/* Brand row */}
        <div className="flex flex-col gap-8 pb-8 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <Link href="/" className="inline-flex h-[70px] items-center rounded-xl bg-white px-6">
              <Image src="/zoikohr-logo-svg.svg" alt="Zoiko HR" width={228} height={39} className="h-auto w-[228px]" />
            </Link>
            <p className="mt-6 max-w-[480px] text-[17px] leading-[26px] text-[#dce6f5]">
              A global HR management platform for structured, secure and
              accountable people operations.
            </p>
            <ul className="mt-5 flex flex-wrap items-center gap-3" aria-label="Zoiko HR on social media">
              {SOCIAL_LINKS.map((s) => {
                const icon = (
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden>
                    {s.icon}
                  </svg>
                );
                const circle =
                  "flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10";
                return (
                  <li key={s.label}>
                    {s.href ? (
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Zoiko HR on ${s.label}`}
                        className={`${circle} transition-colors duration-150 hover:bg-white hover:text-[#04276a]`}
                      >
                        {icon}
                      </a>
                    ) : (
                      <span role="img" aria-label={s.label} className={circle}>
                        {icon}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 font-medium lg:shrink-0 lg:pt-5">
            <Selector label="Region" value="Global" showLabel />
            {divider}
            <Selector label="Language" value="English" showLabel />
            {divider}
            <Link href="/sign-in" className={`inline-flex items-center gap-2 font-semibold ${LINK_CLASS}`}>
              Sign In <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        {/* Link columns — xl widths follow the design's uneven column grid */}
        <div className="grid grid-cols-2 gap-y-10 py-9 md:grid-cols-4 xl:grid-cols-[187fr_213fr_181fr_161fr_203fr_213fr_max-content]">
          {FOOTER_COLUMNS.map((col, i) => (
            <div key={col.title} className="pr-4 xl:last:pr-0">
              <div className="flex items-center gap-2.5">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                    i % 2 === 0 ? "border-[#2fd0e4]/40 bg-[#2fd0e4]/20" : "border-[#f5b916]/40 bg-[#f5b916]/15"
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                    className="h-[18px] w-[18px]"
                  >
                    <path d={col.icon} />
                  </svg>
                </span>
                <p className="font-heading text-lg font-bold leading-tight text-[#2fd0e4]">{col.title}</p>
              </div>
              <ul className="mt-[18px] space-y-2.5 pl-0.5 text-sm leading-[22px] text-[#dce6f5]">
                {col.links.map((link) => (
                  <li key={link}>
                    <FooterLink label={link} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Headquarters */}
        <div className="grid gap-8 py-8 sm:grid-cols-2 xl:grid-cols-4 xl:gap-0 xl:divide-x xl:divide-white/15">
          {HEADQUARTERS.map((hq) => (
            <div key={hq.title} className="flex gap-3.5 xl:px-[30px] xl:first:pl-0 xl:last:pr-0">
              <svg viewBox="0 0 24 24" fill="#f5b916" aria-hidden className="h-6 w-[22px] shrink-0">
                <path
                  fillRule="evenodd"
                  d="M12 2a7.5 7.5 0 0 0-7.5 7.5C4.5 15 12 22.5 12 22.5S19.5 15 19.5 9.5A7.5 7.5 0 0 0 12 2zm0 10.2a2.7 2.7 0 1 0 0-5.4 2.7 2.7 0 0 0 0 5.4z"
                />
              </svg>
              <div>
                <p className="font-heading text-[17px] font-bold leading-6">{hq.title}</p>
                <address className="mt-1.5 text-[15px] not-italic leading-6 text-[#a9bbd6]">
                  {hq.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </div>
          ))}
        </div>

        {/* Legal links */}
        <ul className="flex flex-wrap gap-x-8 gap-y-3 py-7 text-[15px] text-[#dce6f5]">
          {LEGAL_LINKS.map((link) => (
            <li key={link} className="flex items-center gap-2">
              {link === "Cookie Settings" && (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#f5b916"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                  className="h-4 w-4"
                >
                  <path d="M12 2.5a9.5 9.5 0 1 0 9.5 9.5 4.5 4.5 0 0 1-5-4.5 4.5 4.5 0 0 1-4.5-5zM8.5 9h.01M8 14.5h.01M13 12.5h.01M14.5 17h.01" />
                </svg>
              )}
              <FooterLink label={link} />
            </li>
          ))}
        </ul>

        {/* Fine print */}
        <div className="space-y-2 pt-5 text-sm leading-[23px] text-[#a9bbd6]">
          <p className="text-[#dce6f5]">
            © {year} Zoiko HR. Zoiko HR is owned and operated by Zoiko Tech
            Inc., a Zoiko Group company. All rights reserved.
          </p>
          <p>
            Zoiko HR provides software for workforce administration. It does
            not provide legal, tax, payroll, employment, compliance, or
            professional advice and does not guarantee compliance with any
            law. Customers remain responsible for their policies, employment
            decisions, configurations, and compliance obligations.
          </p>
          <p>
            Product capabilities, integrations, hosting, implementation,
            support and availability may vary by plan, contract, configuration
            and jurisdiction.
          </p>
        </div>
      </div>
    </footer>
  );
}
