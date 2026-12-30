import Image from "next/image";
import Link from "next/link";

const PLANS_LINKS = [
  { label: "Zoiko HR Core", href: "#pricing" },
  { label: "Zoiko HR Advanced", href: "#pricing" },
  { label: "Zoiko HR Enterprise", href: "#pricing" },
  { label: "Compare plans", href: "#compare" },
];

const SEASONAL_LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing calculator", href: "#pricing" },
  { label: "Offer terms", href: "#offer-terms" },
  { label: "Request a quote", href: "#quote-form" },
];

const COMPANY_LINKS = [
  { label: "Contact sales", href: "/contact-sales" },
  { label: "Privacy policy", href: "/privacy-notice" },
  { label: "Terms of service", href: "/terms-of-service" },
];

export function HolidayFooter() {
  return (
    <footer className="bg-[#081B31] text-white">
      <div className="mx-auto w-full max-w-[1440px] px-5 pb-10 pt-20 sm:px-8 lg:px-12 xl:px-[132px]">
        {/* Top Columns */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[minmax(0,336px)_repeat(3,minmax(0,1fr))] lg:gap-10">
          {/* Brand Column */}
          <div>
            <Link
              href="/"
              className="inline-flex h-[54px] items-center rounded-[14px] bg-white px-[18px]"
            >
              <Image
                src="/images/holiday-sales/zoiko-logo-footer.png"
                alt="Zoiko HR"
                width={190}
                height={30}
                className="h-[30px] w-auto"
              />
            </Link>

            <p className="mt-6 max-w-[312px] text-[14px] leading-[22.4px] text-[#A9BBD1]">
              Zoiko HR Core, Advanced and Enterprise plans for people operations
              — from growing teams to multi-entity, global organisations.
            </p>
          </div>

          {/* Plans */}
          <div>
            <h3 className="text-[15px] font-bold text-white">Plans</h3>
            <ul className="mt-4 space-y-3">
              {PLANS_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-[14px] text-[#A9BBD1] transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Seasonal offer */}
          <div>
            <h3 className="text-[15px] font-bold text-white">Seasonal offer</h3>
            <ul className="mt-4 space-y-3">
              {SEASONAL_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-[14px] text-[#A9BBD1] transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-[15px] font-bold text-white">Company</h3>
            <ul className="mt-4 space-y-3">
              {COMPANY_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[14px] text-[#A9BBD1] transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Dots */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-[13px] leading-[1.6] text-[#A9BBD1]">
            © 2026 Zoiko HR. Prices in USD, illustrative and before taxes or
            excluded fees. Offer subject to campaign sign-off.
          </p>

          <div className="flex items-center gap-2" aria-hidden>
            <span className="h-3 w-3 rounded-full bg-[#0B5290]" />
            <span className="h-3 w-3 rounded-full bg-[#EEC33C]" />
            <span className="h-3 w-3 rounded-full bg-[#4CC6D4]" />
          </div>
        </div>
      </div>
    </footer>
  );
}
