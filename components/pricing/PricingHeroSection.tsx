import Link from "next/link";
import { PlaceholderImage, Reveal } from "@/components/ui";
import { ArrowIcon, ArrowLink, PRICING_LINKS, PricingContainer } from "./shared";

function HeroPhoto({
  src,
  alt,
  caption,
  ratio,
}: {
  src: string;
  alt: string;
  caption: string;
  ratio: string;
}) {
  return (
    <figure>
      <PlaceholderImage src={src} alt={alt} className={`w-full rounded-xl ${ratio}`} />
      <figcaption className="mt-2.5 text-sm font-semibold text-white">
        {caption}
      </figcaption>
    </figure>
  );
}

export function PricingHeroSection() {
  return (
    <section className="bg-[linear-gradient(100deg,#091B2F_0%,#0C253C_50%,#10324D_100%)] py-14 text-white lg:py-8">
      <PricingContainer>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16 xl:gap-28">
          <div>
            <Reveal>
              <p className="flex items-center gap-3.5 text-[13px] font-semibold uppercase tracking-wide text-[#4CC9C6]">
                <span aria-hidden className="h-1 w-[34px] bg-[#EFC13B]" />
                Plans &amp; Pricing
              </p>
              <h1 className="mt-7 max-w-[500px] text-[40px] font-semibold leading-[1.12] tracking-[-0.02em] sm:text-[56px] lg:text-[46px] xl:text-[56px]">
                HR plans built for the way you grow.
              </h1>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-8 max-w-[480px] text-lg leading-7 text-[#C9D6EB]">
                One HR platform for your people, processes, and growth. Explore
                the plan that fits your workforce, organizational structure, and
                locations — today and as you scale.
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-9 flex flex-wrap gap-3.5">
                <Link
                  href={PRICING_LINKS.compare}
                  className="inline-flex min-h-[52px] items-center gap-7 rounded-md bg-[#EFC13B] px-5 font-semibold text-[#102A43] transition-colors hover:bg-[#F5CF5E]"
                >
                  Compare Plans
                  <ArrowIcon className="h-4 w-4 rotate-90" />
                </Link>
                <Link
                  href={PRICING_LINKS.sales}
                  className="inline-flex min-h-[52px] items-center gap-6 rounded-md border border-white/70 px-5 font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Request Pricing
                  <ArrowIcon />
                </Link>
              </div>
              <div className="mt-7">
                <ArrowLink href={PRICING_LINKS.tour} className="text-[#4CC9C6]">
                  Take the Product Tour
                </ArrowLink>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-7 border-t border-white/25 pt-4">
                <p className="max-w-[290px] text-[13px] leading-5 text-[#C9D6EB]">
                  Plan availability and pricing may vary by region,
                  configuration, and contract.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12} amount={0.1}>
            <HeroPhoto
              src="/images/pricing/hero-workforce-planning.webp"
              alt="Three colleagues in discussion around a laptop"
              caption="Workforce planning"
              ratio="aspect-[716/343]"
            />
            <div className="mt-4 grid grid-cols-2 gap-3.5">
              <HeroPhoto
                src="/images/pricing/hero-employee-onboarding.webp"
                alt="Two colleagues reviewing a laptop together"
                caption="Employee onboarding"
                ratio="aspect-[351/184]"
              />
              <HeroPhoto
                src="/images/pricing/hero-multi-location-operations.webp"
                alt="A manager and a site worker looking at a tablet"
                caption="Multi-location people operations"
                ratio="aspect-[351/184]"
              />
            </div>
          </Reveal>
        </div>
      </PricingContainer>
    </section>
  );
}
