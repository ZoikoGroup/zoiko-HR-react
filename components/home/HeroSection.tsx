import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal, Button } from "@/components/ui";
import { HeroDashboardCard } from "./HeroDashboardCard";

function LineIcon({ children, className }: { children: ReactNode; className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      {children}
    </svg>
  );
}

const CAPABILITIES = [
  {
    lines: ["Core HR", "& Records"],
    icon: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20v-1.5a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5V20zM15.5 4.8a3.5 3.5 0 0 1 0 6.4M18 14a5 5 0 0 1 3.5 4.7V20h-2.5" />
      </>
    ),
  },
  {
    lines: ["Leave &", "Attendance"],
    icon: (
      <>
        <rect x="3" y="4.5" width="18" height="16.5" rx="2" />
        <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
      </>
    ),
  },
  {
    lines: ["Onboarding", "& Offboarding"],
    icon: (
      <>
        <path d="M9 15l-3-3c1.5-5 6-9.5 15-9-.5 9-4 13.5-9 15zM6.5 11.5H3l3-4.5h3M12.5 17.5V21l4.5-3v-3M6 16c-1.5 1-2 3-2 4.5 1.5 0 3.5-.5 4.5-2" />
        <circle cx="15" cy="9" r="1.8" />
      </>
    ),
  },
  {
    lines: ["Performance", "& Goals"],
    icon: (
      <>
        <rect x="2.5" y="13" width="4.5" height="8" rx="1" />
        <rect x="9.75" y="8.5" width="4.5" height="12.5" rx="1" />
        <rect x="17" y="3" width="4.5" height="18" rx="1" />
      </>
    ),
  },
  {
    lines: ["Compliance", "& Governance"],
    icon: <path d="M12 2.5l8.5 3v6c0 5-3.5 8.5-8.5 10-5-1.5-8.5-5-8.5-10v-6zM8.5 12l2.5 2.5 4.5-5" />,
  },
];

const BENEFITS = [
  {
    title: "Global & Multi-Entity",
    description: "Run HR across countries and entities",
    icon: (
      <>
        <circle cx="12" cy="12" r="9.5" />
        <ellipse cx="12" cy="12" rx="4.5" ry="9.5" />
        <path d="M2.5 12h19M4 7h16M4 17h16" />
      </>
    ),
  },
  {
    title: "Jurisdiction-Aware",
    description: "Aligned to local employment laws",
    icon: <path d="M12 2.5l9.5 4.5-9.5 4.5L2.5 7zM2.5 12l9.5 4.5 9.5-4.5M2.5 16.5L12 21l9.5-4.5" />,
  },
  {
    title: "Secure & Compliant",
    description: "Enterprise-grade security and privacy",
    icon: <path d="M6.5 19a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.5-1A5 5 0 0 1 17.5 19z" />,
  },
  {
    title: "AI-Powered",
    description: "Automate, analyse and get insights",
    icon: (
      <>
        <rect x="4.5" y="4.5" width="15" height="15" rx="2" />
        <path d="M8 4.5v-3M12 4.5v-3M16 4.5v-3M8 22.5v-3M12 22.5v-3M16 22.5v-3M4.5 8h-3M4.5 12h-3M4.5 16h-3M22.5 8h-3M22.5 12h-3M22.5 16h-3M8 15l2.25-6 2.25 6M8.75 13h3M15.5 9v6" />
      </>
    ),
  },
];

function HeroWave() {
  return (
    <svg
      viewBox="0 630 1600 95"
      preserveAspectRatio="none"
      aria-hidden
      className="absolute inset-x-0 -bottom-px z-10 h-14 w-full sm:h-20 lg:h-[6vw]"
    >
      <defs>
        <linearGradient id="hero-wave-blue" x1="0" x2="1">
          <stop offset="0" stopColor="#0a6fe0" />
          <stop offset="1" stopColor="#1fc0f5" />
        </linearGradient>
        <linearGradient id="hero-wave-cyan" x1="0" x2="1">
          <stop offset="0" stopColor="#2bbdf0" />
          <stop offset="0.5" stopColor="#4ff0ee" />
          <stop offset="1" stopColor="#1a9be0" />
        </linearGradient>
        <linearGradient id="hero-wave-gold" x1="0" x2="1">
          <stop offset="0" stopColor="#ffdc62" />
          <stop offset="1" stopColor="#f5b52e" />
        </linearGradient>
      </defs>
      <path fill="url(#hero-wave-gold)" d="M1130 712C1330 696 1480 690 1600 650V726H1130Z" />
      <path fill="#0b3fa8" d="M1280 690C1400 680 1500 662 1600 634V652C1500 680 1400 690 1280 690Z" />
      <path fill="url(#hero-wave-blue)" d="M0 656C150 638 300 645 450 662C520 670 580 672 660 666V726H0Z" />
      <path fill="url(#hero-wave-cyan)" d="M300 698C450 690 600 655 800 653C980 652 1080 700 1260 718L300 726Z" />
      <path
        fill="#fff"
        d="M0 692C120 680 200 682 300 696C420 712 520 716 660 702C800 688 900 694 1000 710C1100 718 1300 721 1400 719C1480 717 1540 708 1600 698V726H0Z"
      />
    </svg>
  );
}

export function HeroSection() {
  return (
    <section className="bg-white">
      <div className="relative isolate overflow-hidden bg-[#03143a] text-white lg:flex lg:min-h-[max(600px,38vw)] lg:items-center">
        <div className="relative z-20 mx-auto w-full max-w-[1720px] px-6 pb-10 pt-12 lg:px-10 lg:pb-[7vw] lg:pt-10 xl:px-14">
          <div className="lg:w-[48%] xl:w-[45%]">
            <Reveal>
              <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-white/90 sm:text-sm sm:tracking-[0.25em] lg:text-xs xl:text-sm">
                <span aria-hidden className="h-[3px] w-8 shrink-0 bg-[#f7c325] sm:w-10" />
                Global HR Management Platform
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-5 text-[clamp(1.75rem,7.4vw,3.25rem)] font-bold leading-[1.15] tracking-tight lg:text-[clamp(2rem,3.35vw,3.4rem)]">
                <span className="block lg:whitespace-nowrap">One Global Workforce.</span>
                <span className="block lg:whitespace-nowrap">
                  One <span className="text-[#12e6f5]">Smarter HR Platform.</span>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-5 max-w-[620px] leading-relaxed text-white/90 xl:text-lg xl:leading-relaxed">
                Manage employee records, onboarding, leave, documents, approvals
                and performance — in one governed platform, configured for every
                entity, location and jurisdiction you operate in.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Button
                  href="/book-a-demo"
                  className="border border-white/60 !bg-[#004dff] !py-3 hover:!bg-primary-dark xl:!px-8 xl:!text-base"
                >
                  Book a Demo <span aria-hidden>→</span>
                </Button>
                <Button
                  href="/product-tour"
                  variant="outline"
                  className="!border-white !py-3 !text-white hover:!bg-white/10 xl:!text-base"
                >
                  Take the Product Tour
                  <svg viewBox="0 0 10 12" fill="currentColor" aria-hidden className="h-3 w-2.5">
                    <path d="M0 0l10 6-10 6z" />
                  </svg>
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.32}>
              <ul className="mt-9 grid grid-cols-3 gap-y-6 sm:grid-cols-5">
                {CAPABILITIES.map((item, i) => (
                  <li
                    key={item.lines[0]}
                    className={`flex flex-col items-center px-1 text-center text-xs leading-snug xl:text-sm xl:leading-snug ${
                      i > 0 ? "sm:border-l sm:border-white/25" : ""
                    }`}
                  >
                    <LineIcon className="mb-1.5 h-8 w-8">{item.icon}</LineIcon>
                    <span className="block whitespace-nowrap">{item.lines[0]}</span>
                    <span className="block whitespace-nowrap">{item.lines[1]}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        {/* Below the copy on small screens, behind it from lg up */}
        <div className="relative aspect-[4/3] w-full sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[77%]">
          <Image
            src="/images/home/hero-hr-team-collaboration.webp"
            alt="Three colleagues smiling at a laptop beside a Zoiko HR overview dashboard showing 1,248 employees, 36 on leave and 12 approvals"
            fill
            priority
            sizes="(min-width: 1024px) 77vw, 100vw"
            className="object-cover object-[100%_40%]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(180deg,#03143a_0%,transparent_25%)] lg:bg-[linear-gradient(90deg,#03143a_0%,rgba(3,20,58,0.94)_18%,rgba(3,20,58,0.55)_33%,transparent_50%)]"
          />
        </div>

        <HeroDashboardCard />
        <HeroWave />
      </div>

      <div className="mx-auto w-full max-w-[1720px] px-6 py-7 lg:px-10 xl:px-14">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-slate-200">
          {BENEFITS.map((item) => (
            <li key={item.title} className="flex items-center gap-4 lg:px-4 lg:first:pl-0 lg:last:pr-0 xl:px-7">
              <LineIcon className="h-11 w-11 shrink-0 text-[#0b5cad]">{item.icon}</LineIcon>
              <div>
                <p className="font-heading font-bold text-ink">{item.title}</p>
                <p className="text-sm leading-snug text-ink/75">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
