"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type FooterLinkItem = {
  label: string;
  href?: string;
  external?: boolean;
};

type FooterColumn = {
  id: string;
  title: string;
  icon: string;
  accent: "cyan" | "gold";
  links: FooterLinkItem[];
};

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    id: "platform",
    title: "Platform",
    icon: "/images/footer/icons/col-platform.svg",
    accent: "cyan",
    links: [
      { label: "Platform Overview", href: "/platform" },
      { label: "Core HR", href: "/core-hr" },
      { label: "Global HR Management", href: "/global-hr-management" },
      { label: "Employee Records", href: "/employee-records" },
      { label: "Onboarding & Lifecycle", href: "/onboarding-lifecycle" },
      { label: "Workflows & Approvals", href: "/workflows-approvals" },
      { label: "Integrations", href: "/integrations" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    id: "solutions",
    title: "Solutions",
    icon: "/images/footer/icons/col-solutions.svg",
    accent: "gold",
    links: [
      { label: "Solutions Overview", href: "/solutions" },
      { label: "Growing Businesses", href: "/growing-businesses" },
      { label: "Mid-Market Organizations", href: "/mid-market" },
      { label: "Global Organizations", href: "/global-organizations" },
      { label: "Multi-Entity Enterprises", href: "/multi-entity-enterprises" },
      { label: "HR Teams", href: "/hr-teams" },
      { label: "Connect HR, Time & Payroll", href: "/connect-hr" },
    ],
  },
  {
    id: "resources",
    title: "Resources",
    icon: "/images/footer/icons/col-resources.svg",
    accent: "cyan",
    links: [
      { label: "Resource Center", href: "/resource-center" },
      { label: "Product Tour", href: "/product-tour" },
      { label: "HR Guides", href: "/hr-guides" },
      { label: "Blog", href: "/blog" },
      { label: "Customer Stories", href: "/customer-stories" },
      { label: "Implementation Guide", href: "/implementation-guide" },
      { label: "Compare Zoiko HR", href: "/compare-hr" },
      { label: "FAQ", href: "/resources/faq" },
    ],
  },
  {
    id: "company",
    title: "Company",
    icon: "/images/footer/icons/col-company.svg",
    accent: "gold",
    links: [
      { label: "About Zoiko HR", href: "/about" },
      { label: "Leadership", href: "/leadership" },
      { label: "About Zoiko Group", href: "/about-zoiko-group" },
      { label: "Careers", href: "/careers" },
      { label: "Partners", href: "/partners" },
      { label: "Newsroom", href: "/press-newsrooms" },
    ],
  },
  {
    id: "support",
    title: "Support",
    icon: "/images/footer/icons/col-support.svg",
    accent: "cyan",
    links: [
      { label: "Help Center", href: "/help-center" },
      { label: "Documentation", href: "/documentation" },
      { label: "Administrator Guide", href: "/administrator-guide" },
      { label: "Developer Documentation", href: "/developers" },
      { label: "Product Updates", href: "/product-updates" },
      { label: "Service Status", href: "/service-status" },
      { label: "Contact Support", href: "/contact-support" },
    ],
  },
  {
    id: "legal",
    title: "Legal & Trust",
    icon: "/images/footer/icons/col-legal.svg",
    accent: "gold",
    links: [
      { label: "Trust Center", href: "/trust-center" },
      { label: "Security & Privacy", href: "/security-privacy" },
      { label: "AI Governance", href: "/ai-governance" },
      { label: "Accessibility", href: "/accessibility" },
      { label: "Data Processing Addendum", href: "/data-processing-addendum" },
      { label: "Subprocessors", href: "/subprocessors" },
      { label: "Security Reporting", href: "/security-reporting" },
    ],
  },
  {
    id: "connect",
    title: "Connect",
    icon: "/images/footer/icons/col-connect.svg",
    accent: "cyan",
    links: [
      { label: "Contact Us", href: "/contact-us" },
      { label: "Contact Sales", href: "/contact-sales" },
      { label: "Contact Support", href: "/contact-support" },
      { label: "Partner With Us", href: "/partner-with-us" },
      { label: "Media Inquiries", href: "/media-inquiries" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/zoikohr",
        external: true,
      },
      {
        label: "YouTube",
        href: "https://www.youtube.com/@ZoikoHR",
        external: true,
      },
    ],
  },
];

const SOCIAL_LINKS: { label: string; href?: string; icon: string }[] = [
  {
    label: "Zoiko HR on X (opens in a new tab)",
    href: "https://x.com/ZoikoHR",
    icon: "/images/footer/icons/social-x.svg",
  },
  {
    label: "Zoiko HR on LinkedIn (opens in a new tab)",
    href: "https://www.linkedin.com/company/zoikohr",
    icon: "/images/footer/icons/social-linkedin.svg",
  },
  {
    label: "Zoiko HR on Instagram (opens in a new tab)",
    href: "https://www.instagram.com/zoikohr/",
    icon: "/images/footer/icons/social-instagram.svg",
  },
  {
    label: "Zoiko HR on YouTube (opens in a new tab)",
    href: "https://www.youtube.com/@ZoikoHR",
    icon: "/images/footer/icons/social-youtube.svg",
  },
  {
    label: "Zoiko HR on Facebook (opens in a new tab)",
    href: "https://www.facebook.com/zoikohr/",
    icon: "/images/footer/icons/social-facebook.svg",
  },
  {
    label: "Zoiko HR on Slack",
    icon: "/images/footer/icons/social-slack.svg",
  },
];

const HEADQUARTERS = [
  {
    title: "Headquarters — USA",
    lines: [
      "1401 21st Street, Suite R",
      "Sacramento, CA 95811",
      "United States of America",
    ],
  },
  {
    title: "European Headquarters",
    lines: [
      "167–169 Great Portland Street",
      "5th Floor",
      "London W1W 5PF",
      "United Kingdom",
    ],
  },
  {
    title: "Pan-Asian Headquarters",
    lines: [
      "No. 17, 2nd Floor, 7th Main Road",
      "II Stage, Hoysala Nagar,",
      "Indiranagar",
      "Bengaluru North, Bengaluru,",
      "Karnataka 560038",
      "India",
    ],
  },
  {
    title: "Pan-African Headquarters",
    lines: [
      "9th Floor, 5th Street",
      "Sandhurst, Sandton",
      "Johannesburg, Gauteng 2196",
      "South Africa",
    ],
  },
];

const LEGAL_LINKS = [
  { label: "Privacy Notice", href: "/privacy-notice" },
  { label: "Cookie Notice", href: "/cookie-notice" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Acceptable Use Policy", href: "/acceptable-use-policy" },
  { label: "Legal Notices", href: "/legal-notices" },
  { label: "Sitemap", href: "/sitemap" },
];

const REGIONS = ["Global"];

const LANGUAGES = ["English"];

export function Footer() {
  const year = new Date().getFullYear();
  const [region, setRegion] = useState("Global");
  const [language, setLanguage] = useState("English");
  const [openPicker, setOpenPicker] = useState<"region" | "language" | null>(
    null
  );
  const [openMobileCols, setOpenMobileCols] = useState<Record<string, boolean>>(
    {}
  );
  const pickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setOpenPicker(null);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const toggleMobileCol = (id: string) => {
    setOpenMobileCols((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <footer
      className="relative text-white"
      style={{
        backgroundImage:
          "radial-gradient(circle at 85% 0%, rgba(11, 60, 140, 1) 0%, rgba(11, 60, 140, 0) 55%), linear-gradient(180deg, rgba(6, 42, 102, 1) 0%, rgba(4, 28, 64, 1) 55%, rgba(3, 21, 47, 1) 100%)",
      }}
    >
      {/* A · Decorative wave transition */}
      <div className="w-full overflow-hidden">
        <Image
          src="/images/footer/icons/footer-wave-transition.svg"
          alt=""
          width={1440}
          height={32}
          aria-hidden="true"
          className="block h-8 w-full object-fill"
        />
      </div>

      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* B · Brand + Utilities */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/14 pb-8 pt-7 lg:flex-row lg:items-start">
          <div className="flex flex-col gap-[22px]">
            <Link
              href="/"
              aria-label="Zoiko HR home"
              className="inline-flex w-fit items-center rounded-[12px] bg-white px-4 py-2.5 shadow-sm"
            >
              <Image
                src="/images/footer/zoiko-hr-logo.png"
                alt="Zoiko HR"
                width={244}
                height={50}
                className="h-[50px] w-auto"
              />
            </Link>

            <p className="max-w-[520px] text-[17px] leading-[26.34px] text-[#E9EEF7]">
              A global HR management platform for structured, secure and
              accountable people operations.
            </p>

            <ul
              className="flex flex-wrap items-center gap-3"
              aria-label="Zoiko HR on social media"
            >
              {SOCIAL_LINKS.map((item) => (
                <li key={item.label}>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/16 bg-white/10 transition-colors duration-150 hover:border-[#33D6EE]/50 hover:bg-white/20"
                    >
                      <Image
                        src={item.icon}
                        alt=""
                        width={20}
                        height={20}
                        className="h-5 w-5"
                      />
                    </a>
                  ) : (
                    <span
                      aria-label={item.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/16 bg-white/10"
                    >
                      <Image
                        src={item.icon}
                        alt=""
                        width={20}
                        height={20}
                        className="h-5 w-5"
                      />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Right Utilities: Region · Language · Sign In */}
          <div
            ref={pickerRef}
            className="flex flex-wrap items-center gap-1.5 pt-3"
          >
            {/* Region */}
            <div className="relative">
              <button
                id="reg-btn"
                type="button"
                aria-haspopup="listbox"
                aria-expanded={openPicker === "region"}
                onClick={() =>
                  setOpenPicker((cur) => (cur === "region" ? null : "region"))
                }
                className="inline-flex items-center gap-2 rounded-lg px-2.5 py-3 transition-colors hover:bg-white/8"
              >
                <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#A9B5CC]">
                  Region
                </span>
                <span className="text-[16px] font-medium text-[#E9EEF7]">
                  {region}
                </span>
                <Image
                  src="/images/footer/icons/chevron-down.svg"
                  alt=""
                  width={14}
                  height={14}
                  className={`h-3.5 w-3.5 transition-transform ${
                    openPicker === "region" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openPicker === "region" && (
                <ul
                  role="listbox"
                  aria-labelledby="reg-btn"
                  className="absolute right-0 z-20 mt-1 min-w-[176px] rounded-xl border border-white/16 bg-[#062354] py-1.5 shadow-xl"
                >
                  {REGIONS.map((item) => (
                    <li key={item}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={region === item}
                        onClick={() => {
                          setRegion(item);
                          setOpenPicker(null);
                        }}
                        className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-[14px] transition-colors hover:bg-white/10 ${
                          region === item
                            ? "font-semibold text-[#33D6EE]"
                            : "text-[#E9EEF7]"
                        }`}
                      >
                        <span>{item}</span>
                        {region === item && <span aria-hidden>✓</span>}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <span
              aria-hidden="true"
              className="mx-2.5 h-6 w-px bg-white/14"
            />

            {/* Language */}
            <div className="relative">
              <button
                id="lang-btn"
                type="button"
                aria-haspopup="listbox"
                aria-expanded={openPicker === "language"}
                onClick={() =>
                  setOpenPicker((cur) =>
                    cur === "language" ? null : "language"
                  )
                }
                className="inline-flex items-center gap-2 rounded-lg px-2.5 py-3 transition-colors hover:bg-white/8"
              >
                <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#A9B5CC]">
                  Language
                </span>
                <span className="text-[16px] font-medium text-[#E9EEF7]">
                  {language}
                </span>
                <Image
                  src="/images/footer/icons/chevron-down.svg"
                  alt=""
                  width={14}
                  height={14}
                  className={`h-3.5 w-3.5 transition-transform ${
                    openPicker === "language" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openPicker === "language" && (
                <ul
                  role="listbox"
                  aria-labelledby="lang-btn"
                  className="absolute right-0 z-20 mt-1 min-w-[150px] rounded-xl border border-white/16 bg-[#062354] py-1.5 shadow-xl"
                >
                  {LANGUAGES.map((item) => (
                    <li key={item}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={language === item}
                        onClick={() => {
                          setLanguage(item);
                          setOpenPicker(null);
                        }}
                        className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-[14px] transition-colors hover:bg-white/10 ${
                          language === item
                            ? "font-semibold text-[#33D6EE]"
                            : "text-[#E9EEF7]"
                        }`}
                      >
                        <span>{item}</span>
                        {language === item && <span aria-hidden>✓</span>}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <span
              aria-hidden="true"
              className="mx-2.5 h-6 w-px bg-white/14"
            />

            {/* Sign In */}
            <Link
              href="/sign-in"
              className="inline-flex items-center gap-2 rounded-lg py-3 pl-2.5 pr-1.5 text-[16px] font-semibold text-white transition-colors hover:text-[#33D6EE]"
            >
              <span>Sign In</span>
              <Image
                src="/images/footer/icons/sign-in-arrow.svg"
                alt=""
                width={18}
                height={18}
                className="h-[18px] w-[18px]"
              />
            </Link>
          </div>
        </div>

        {/* C · Navigation Columns */}
        <nav
          aria-label="Footer"
          className="grid grid-cols-1 gap-6 border-b border-white/14 py-9 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 md:grid-cols-4 xl:flex xl:items-start xl:justify-between xl:gap-5"
        >
          {FOOTER_COLUMNS.map((col) => {
            const isMobileOpen = !!openMobileCols[col.id];
            const badgeStyle =
              col.accent === "cyan"
                ? {
                    backgroundImage:
                      "linear-gradient(135deg, rgba(51, 214, 238, 0.28) 0%, rgba(21, 96, 242, 0.35) 100%)",
                    borderColor: "rgba(51, 214, 238, 0.35)",
                  }
                : {
                    backgroundImage:
                      "linear-gradient(135deg, rgba(242, 185, 26, 0.28) 0%, rgba(21, 96, 242, 0.3) 100%)",
                    borderColor: "rgba(242, 185, 26, 0.4)",
                  };

            return (
              <div key={col.id} className="flex flex-col gap-4">
                <h2 className="m-0">
                  <button
                    id={`fh-${col.id}`}
                    type="button"
                    aria-expanded={isMobileOpen}
                    aria-controls={`fl-${col.id}`}
                    onClick={() => toggleMobileCol(col.id)}
                    className="flex w-full items-center justify-between gap-2.5 text-left sm:pointer-events-none sm:w-auto sm:justify-start"
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border shadow-[inset_0_1px_0_1px_rgba(255,255,255,0.12)]"
                        style={badgeStyle}
                      >
                        <Image
                          src={col.icon}
                          alt=""
                          width={18}
                          height={18}
                          className="h-[18px] w-[18px]"
                        />
                      </span>
                      <span className="font-heading text-[18px] font-extrabold tracking-[-0.01em] text-[#33D6EE]">
                        {col.title}
                      </span>
                    </span>

                    <Image
                      src="/images/footer/icons/chevron-down.svg"
                      alt=""
                      width={14}
                      height={14}
                      className={`h-3.5 w-3.5 transition-transform sm:hidden ${
                        isMobileOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h2>

                <ul
                  id={`fl-${col.id}`}
                  className={`${
                    isMobileOpen ? "flex" : "hidden"
                  } flex-col gap-1.5 pl-0.5 sm:flex`}
                >
                  {col.links.map((item) => {
                    const href = item.href ?? "/";
                    return (
                      <li key={item.label} className="py-[1.5px]">
                        {item.external ? (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${item.label} (opens in a new tab)`}
                            className="inline-flex items-center gap-1 text-[14.5px] leading-[21.75px] text-[#E9EEF7] transition-colors hover:text-[#33D6EE]"
                          >
                            <span>{item.label}</span>
                            <span
                              aria-hidden="true"
                              className="text-[12px] leading-none text-[#A9B5CC]"
                            >
                              ↗
                            </span>
                          </a>
                        ) : (
                          <Link
                            href={href}
                            className="inline-block text-[14.5px] leading-[21.75px] text-[#E9EEF7] transition-colors hover:text-[#33D6EE]"
                          >
                            {item.label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </nav>

        {/* D · Regional Headquarters */}
        <ul
          aria-label="Regional headquarters"
          className="grid grid-cols-1 gap-8 border-b border-white/14 py-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-0"
        >
          {HEADQUARTERS.map((hq, index) => (
            <li
              key={hq.title}
              className={`grid grid-cols-[24px_minmax(0,1fr)] gap-x-3 gap-y-1.5 ${
                index === 0
                  ? "lg:pr-7"
                  : index === HEADQUARTERS.length - 1
                    ? "lg:border-l lg:border-white/14 lg:pl-7"
                    : "lg:border-l lg:border-white/14 lg:px-7"
              }`}
            >
              <div className="pt-0.5">
                <Image
                  src="/images/footer/icons/location-pin.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="h-[22px] w-[22px]"
                />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-heading text-[17px] font-extrabold leading-[23px] tracking-[-0.01em] text-white">
                  {hq.title}
                </h3>
                <address className="not-italic text-[15px] leading-[24px] text-[#C3CDE0]">
                  {hq.lines.map((line, i) => (
                    <span key={line}>
                      {line}
                      {i < hq.lines.length - 1 && <br />}
                    </span>
                  ))}
                </address>
              </div>
            </li>
          ))}
        </ul>

        {/* E · Legal Bar */}
        <nav
          aria-label="Legal"
          className="flex flex-wrap items-center gap-x-8 gap-y-1 border-b border-white/14 py-[18px]"
        >
          {LEGAL_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="py-2.5 text-[15px] text-[#E9EEF7] transition-colors hover:text-[#33D6EE]"
            >
              {item.label}
            </Link>
          ))}

          <Link
            id="cookie-btn"
            href="/cookie-settings"
            className="inline-flex items-center gap-2 py-2.5 text-[15px] text-[#E9EEF7] transition-colors hover:text-[#33D6EE]"
          >
            <Image
              src="/images/footer/icons/cookie-settings.svg"
              alt=""
              width={16}
              height={16}
              className="h-4 w-4 shrink-0"
            />
            <span>Cookie Settings</span>
          </Link>
        </nav>

        {/* F · Ownership + Disclaimer */}
        <div className="flex flex-col gap-2 pb-10 pt-5">
          <p className="text-[14px] leading-[22.4px] text-[#C3CDE0]">
            © {year} Zoiko HR. Zoiko HR is owned and operated by Zoiko Tech
            Inc., a Zoiko Group company. All rights reserved.
          </p>
          <p className="text-[14px] leading-[22.4px] text-[#A9B5CC]">
            Zoiko HR provides software for workforce administration. It does not
            provide legal, tax, payroll, employment, compliance, or professional
            advice and does not guarantee compliance with any law. Customers
            remain responsible for their policies, employment decisions,
            configurations, and compliance obligations.
          </p>
          <p className="text-[14px] leading-[22.4px] text-[#A9B5CC]">
            Product capabilities, integrations, hosting, implementation, support
            and availability may vary by plan, contract, configuration and
            jurisdiction.
          </p>
        </div>
      </div>
    </footer>
  );
}
