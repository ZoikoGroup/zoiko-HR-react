import { PRICING_LINKS } from "./shared";

type PlanCta = { label: string; href: string };

export type Plan = {
  id: "essentials" | "growth" | "scale" | "enterprise";
  name: string;
  tagline: string;
  /** USD per active employee. Null means custom, contracted pricing. */
  pricing: { monthly: number; annual: number; monthlyMinimum: number } | null;
  primaryCta: PlanCta;
  secondaryCta: PlanCta;
  entityScope: string;
  features: string[];
  bestFor: string;
};

/** Ordered lowest to highest; the plan selector and tables rely on this order. */
export const PLANS: Plan[] = [
  {
    id: "essentials",
    name: "Essentials",
    tagline: "Dependable HR foundations without operational bloat",
    pricing: { monthly: 6, annual: 60, monthlyMinimum: 30 },
    primaryCta: { label: "Choose Essentials", href: PRICING_LINKS.choosePlan },
    secondaryCta: { label: "See Essentials features", href: PRICING_LINKS.compare },
    entityScope: "1 active legal entity",
    features: [
      "Employee records, directory and org chart",
      "Employee + manager self-service and mobile",
      "Standard onboarding/offboarding",
      "Leave, documents, policies and acknowledgments",
      "Standard workflows and approvals",
      "Standard dashboards/reports + CSV exchange",
      "Governed product help and policy/document Q&A",
      "Baseline security, MFA capability and audit history",
    ],
    bestFor:
      "Organizations running straightforward HR through one active legal entity",
  },
  {
    id: "growth",
    name: "Growth",
    tagline:
      "Run growing people operations with automation, performance and insight",
    pricing: { monthly: 12, annual: 120, monthlyMinimum: 120 },
    primaryCta: { label: "Start 14-Day Growth Trial", href: PRICING_LINKS.trial },
    secondaryCta: { label: "Choose Growth", href: PRICING_LINKS.choosePlan },
    entityScope: "Up to 5 active legal entities",
    features: [
      "Everything in Essentials",
      "Custom/reusable onboarding and lifecycle automation",
      "Advanced leave and multi-policy configuration",
      "No-code workflows + selected conditional approvals",
      "Performance reviews, goals and 1:1 process support",
      "Custom dashboards/reports + scheduling",
      "Expanded integrations + limited API read",
      "Authorized workforce-data Q&A + priority support",
    ],
    bestFor:
      "Growing and mid-market organizations with multiple entities or more configurable HR processes",
  },
  {
    id: "scale",
    name: "Scale",
    tagline: "Advanced control for multi-entity and integrated HR operations",
    pricing: { monthly: 18, annual: 180, monthlyMinimum: 360 },
    primaryCta: { label: "Talk to HR Sales", href: PRICING_LINKS.sales },
    secondaryCta: { label: "Explore Scale", href: PRICING_LINKS.compare },
    entityScope: "Up to 20 active legal entities",
    features: [
      "Everything in Growth",
      "Advanced conditional approvals, maker-checker and bulk actions",
      "Cross-entity analytics and governed metric controls",
      "Full standard API read/write where approved",
      "Webhooks and SAML/OIDC SSO",
      "Advanced integration catalog and secure sharing",
      "Advanced administrative AI / proactive insights",
      "Premium support routing",
    ],
    bestFor:
      "Mid-market and global HR teams requiring identity, APIs, webhooks, consolidated analytics and stronger governance",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "Contracted HR infrastructure for complex organizations",
    pricing: null,
    primaryCta: { label: "Contact Enterprise Sales", href: PRICING_LINKS.sales },
    secondaryCta: { label: "Request a Demo", href: PRICING_LINKS.demo },
    entityScope: "Contracted entity scope",
    features: [
      "Everything in Scale",
      "SCIM and multiple IdPs",
      "Dedicated sandbox / configuration promotion",
      "Custom integration engineering by Order Form/SOW",
      "Enterprise AI source governance, evaluation and audit controls",
      "Named Customer Success / service governance",
      "Contractual support SLA",
      "Negotiated data options where production capability exists",
    ],
    bestFor:
      "Large, regulated or highly complex organizations with bespoke security, integration, data and service requirements",
  },
];
