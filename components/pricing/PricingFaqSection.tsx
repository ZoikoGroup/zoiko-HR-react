"use client";

import { useState } from "react";
import { PlaceholderImage, Reveal } from "@/components/ui";
import { PricingContainer, headingClass } from "./shared";

/**
 * TODO: the design only shows the first answer. Questions without an approved
 * answer are listed but cannot be opened; add `answer` to enable them.
 */
const FAQS: { question: string; answer?: string }[] = [
  {
    question: "How much does Zoiko HR cost?",
    answer:
      "Essentials is $6 per active employee/month with a $30 monthly minimum. Growth is $12 with a $120 minimum. Scale is $18 with a $360 minimum. Enterprise is custom. Where annual billing is offered, 12 months are prepaid for the price of 10. Taxes and separately contracted services may apply.",
  },
  { question: "Which Zoiko HR plan is recommended?" },
  { question: "When should I choose Scale?" },
  { question: "Why is Enterprise custom priced?" },
  { question: "Does Zoiko HR offer a free trial?" },
  { question: "Can I upgrade later?" },
  { question: "Can I downgrade?" },
  { question: "Which plan includes performance management?" },
  { question: "Which plan includes SSO?" },
  { question: "Which plan includes API access?" },
  { question: "Are Zoiko Payroll and ZoikoTime included?" },
  { question: "Do former employees continue to be billed?" },
];

export function PricingFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="pricing-faq" className="scroll-mt-20 bg-[#F5F7FA] py-16 lg:py-24">
      <PricingContainer>
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_minmax(0,39%)] lg:gap-[88px]">
          <div>
            <h2 className={`${headingClass} text-[#102A43]`}>
              Frequently asked questions
            </h2>
            <div className="mt-6">
              {FAQS.map(({ question, answer }, i) => {
                const open = openIndex === i;
                return (
                  <div key={question} className="border-b border-[#E1E7EF]">
                    <h3>
                      <button
                        type="button"
                        disabled={!answer}
                        aria-expanded={open}
                        aria-controls={answer ? `pricing-faq-${i}` : undefined}
                        onClick={() => setOpenIndex(open ? null : i)}
                        className="font-body flex w-full items-center justify-between gap-6 py-[18px] text-left text-[17px] font-semibold leading-6 text-[#102A43] enabled:cursor-pointer enabled:hover:text-[#315EFB]"
                      >
                        {question}
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden
                          className={`h-4 w-4 flex-none transition-transform duration-200 ${open ? "rotate-45" : ""}`}
                        >
                          <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                        </svg>
                      </button>
                    </h3>
                    {answer && (
                      <p
                        id={`pricing-faq-${i}`}
                        hidden={!open}
                        className="max-w-[690px] pb-5 text-base leading-[25px] text-[#42526B]"
                      >
                        {answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          <Reveal>
            <PlaceholderImage
              src="/images/pricing/faq-team-planning.webp"
              alt="A team working through a plan around a table"
              loading="lazy"
              className="mx-auto aspect-[4/5] w-full max-w-[544px] rounded-3xl"
            />
          </Reveal>
        </div>
      </PricingContainer>
    </section>
  );
}
