import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container, Reveal, Button, PlaceholderImage } from "@/components/ui";

const FOOTER_COLUMNS: { title: string; links: string[] }[] = [
  {
    title: "Platform",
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
    links: [
      "About Zoiko HR",
      "Managers",
      "About Zoiko Group",
      "Leadership",
      "Careers",
      "Partners",
      "Newsroom",
    ],
  },
  {
    title: "Support",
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

const SOCIAL_LINKS: { label: string; href: string; icon: ReactNode }[] = [
  {
    label: "X",
    href: "https://x.com/ZoikoHR",
    icon: (
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    ),
  },
  {
    label: "Pinterest",
    href: "https://www.pinterest.com/zoikohr/",
    icon: (
      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z" />
    ),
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
    icon: (
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/zoikohr/",
    icon: (
      <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/zoikohr",
    icon: (
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    ),
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#102A43] text-white">
      {/* Top CTA */}
      <Container className="border-b border-white/10 py-16">
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Build a stronger foundation for global people operations.
              </h2>
              <p className="mt-4 max-w-md text-white/70">
                See how Zoiko HR can centralize workforce information,
                structure HR processes, improve employee and manager access,
                and connect your people operations.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button href="/book-a-demo">Book a Demo</Button>
                <Button
                  href="/pricing"
                  variant="outline"
                  className="!border-white/30 !text-white hover:!border-primary hover:!text-primary"
                >
                  Request Pricing
                </Button>
                <Link
                  href="/product-tour"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-white/80 hover:text-primary"
                >
                  Take the Product Tour <span aria-hidden>→</span>
                </Link>
              </div>
            </div>

            <PlaceholderImage
              src="/images/home/footer.png"
              alt="Team celebrating a milestone together"
              label="Team celebrating together"
              className="w-full rounded-2xl shadow-2xl shadow-black/30 "
            />
          </div>
        </Reveal>
      </Container>

      {/* Brand row */}
      <Container className="flex flex-col gap-2 border-b border-white/10 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Image src="/logo.png" alt="Zoiko HR" width={140} height={40} className="h-10 w-auto" />
          <p className="mt-2 max-w-md text-sm text-white/60">
            A global HR management platform for structured, secure and
            accountable people operations.
          </p>
          <ul className="mt-4 flex items-center gap-3" aria-label="Zoiko HR on social media">
            {SOCIAL_LINKS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Zoiko HR on ${s.label}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/70 transition-colors duration-150 hover:bg-primary hover:text-white"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                    {s.icon}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-center gap-4 text-sm text-white/60">
          <span>Global · English</span>
          <Link
            href="/sign-in"
            className="inline-flex items-center gap-1 font-semibold text-white hover:text-primary"
          >
            Sign In <span aria-hidden>→</span>
          </Link>
        </div>
      </Container>

      {/* Link columns */}
      <Container className="grid grid-cols-2 gap-x-8 gap-y-10 border-b border-white/10 py-12 sm:grid-cols-4">
        {FOOTER_COLUMNS.map((col) => (
          <div key={col.title}>
            <p className="text-sm font-semibold text-white">{col.title}</p>
            <ul className="mt-4 space-y-3">
              {col.links.map((link) => (
                <li key={link}>
                  <Link
                    href={FOOTER_LINK_OVERRIDES[link] ?? `/${slugify(link)}`}
                    className="text-sm text-white/60 transition-colors duration-150 hover:text-primary"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>

      {/* Headquarters */}
      <Container className="grid grid-cols-1 gap-8 border-b border-white/10 py-10 sm:grid-cols-2">
        <div>
          <p className="text-sm font-semibold text-white">Headquarters</p>
          <p className="mt-3 text-sm text-white/60">
            1401 21st Street, Suite R
            <br />
            Sacramento, CA 95811
            <br />
            USA
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">
            European Headquarters
          </p>
          <p className="mt-3 text-sm text-white/60">
            167–169 Great Portland Street
            <br />
            5th Floor
            <br />
            London W1W 5PF
            <br />
            UK
          </p>
        </div>
      </Container>

      {/* Bottom bar */}
      <Container className="py-8">
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/60">
          {LEGAL_LINKS.map((link) => (
            <Link
              key={link}
              href={`/${slugify(link)}`}
              className="underline decoration-white/20 underline-offset-4 transition-colors duration-150 hover:text-primary"
            >
              {link}
            </Link>
          ))}
        </div>
        <p className="mt-6 text-xs text-white/40">
          © {year} Zoiko HR. Zoiko HR is a platform owned and operated by
          Zoiko Tech Inc., a Zoiko Group company. All rights reserved.
        </p>
        <p className="mt-3 max-w-4xl text-xs text-white/40">
          Zoiko HR provides software for workforce administration. It does
          not provide legal, tax, payroll, employment, compliance, or
          professional advice and does not guarantee compliance with any
          law. Customers remain responsible for their policies, employment
          decisions, configurations, and compliance obligations.
        </p>
        <p className="mt-2 max-w-4xl text-xs text-white/40">
          Product capabilities, integrations, hosting, implementation,
          support, and availability may vary by plan, contract, or
          configuration and jurisdiction.
        </p>
      </Container>
    </footer>
  );
}
