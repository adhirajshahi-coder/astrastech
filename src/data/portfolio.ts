export type PillarCategory =
  | "Full-Stack"
  | "AI & Automation"
  | "Digital Marketing";

export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  category: PillarCategory;
  year: string;
  duration: string;
  tagline: string;
  summary: string;
  metrics: CaseStudyMetric[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  problem: string;
  architecture: string[];
  results: string[];
}

export interface ServicePillar {
  number: string;
  category: PillarCategory;
  title: string;
  description: string;
  deliverables: string[];
  tools: string[];
}

export const BRAND_INFO = {
  name: "AstrasTech",
  owner: "Adhiraj Shahi",
  role: "Full-Stack Engineer · AI & Automation · Digital Marketing",
  availability: "Available for Q1 projects",
  responseSla: "Replies within 2 business hours",
  email: "hello@astrastech.dev",
  bookingUrl: "https://cal.com",
  location: "Remote · Worldwide",
  socials: [
    { label: "GitHub", href: "https://github.com/adhirajshahi-coder" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "X / Twitter", href: "https://x.com" },
  ],
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "finpulse-saas-analytics",
    title: "FinPulse — Real-Time SaaS Revenue & Billing Engine",
    client: "FinPulse Labs (Seed SaaS)",
    category: "Full-Stack",
    year: "2026",
    duration: "6 weeks",
    tagline: "Multi-tenant analytics dashboard and usage-based Stripe billing.",
    summary:
      "Architected and shipped a full-stack SaaS platform handling real-time subscription telemetry, role-based access control, and automated Stripe invoicing.",
    metrics: [
      { label: "Page Load (LCP)", value: "0.8s" },
      { label: "Billing Accuracy", value: "99.98%" },
      { label: "Onboarding Time", value: "-62%" },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Stripe", "Tailwind CSS"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/adhirajshahi-coder",
    problem:
      "FinPulse was losing enterprise trials due to a sluggish legacy dashboard and manual spreadsheet-based usage billing that delayed customer invoices by up to 5 days.",
    architecture: [
      "Built a Next.js App Router frontend with server-side streaming and optimistic UI updates for sub-second dashboard interactions.",
      "Designed a normalized PostgreSQL schema with row-level tenant isolation and indexed time-series aggregations.",
      "Implemented idempotent Stripe webhook handlers with a dead-letter retry queue to guarantee zero missed usage events.",
    ],
    results: [
      "Reduced dashboard Largest Contentful Paint from 4.1s to 0.8s across 10k+ daily rows.",
      "Automated 100% of monthly usage-based invoicing, eliminating 18 hours/week of manual ops.",
      "Helped the client close 4 new mid-market annual contracts within 30 days of launch.",
    ],
  },
  {
    slug: "nexus-ai-lead-orchestrator",
    title: "Nexus AI — Autonomous Lead Qualification & CRM Pipeline",
    client: "Nexus B2B Advisory",
    category: "AI & Automation",
    year: "2026",
    duration: "3 weeks",
    tagline: "LLM-powered inbound triage, enrichment, and instant calendar routing.",
    summary:
      "Built an end-to-end AI workflow that enriches inbound leads, scores intent with structured LLM outputs, drafts personalized replies, and syncs directly to HubSpot.",
    metrics: [
      { label: "Lead Response", value: "< 45s" },
      { label: "Qualified Meetings", value: "+44%" },
      { label: "Manual Triage", value: "-85%" },
    ],
    stack: ["Python", "OpenAI API", "n8n", "Webhooks", "HubSpot API", "Supabase"],
    liveUrl: "https://example.com",
    problem:
      "Inbound leads from 4 different channels sat unreviewed for 14+ hours, causing high-intent prospects to book with competitors before sales ever replied.",
    architecture: [
      "Unified form, email, and LinkedIn webhooks into a single fault-tolerant orchestration queue.",
      "Added company domain enrichment and a deterministic JSON-schema LLM classifier to score budget, urgency, and fit.",
      "Connected high-score leads directly to personalized Slack alerts and automated calendar-booking sequences.",
    ],
    results: [
      "Cut average first-response time from 14 hours to under 45 seconds, 24/7.",
      "Increased qualified discovery calls booked per month by 44% without adding headcount.",
      "Saved the sales team ~22 hours per week of repetitive research and CRM data entry.",
    ],
  },
  {
    slug: "velox-growth-attribution-funnel",
    title: "Velox — High-Conversion Funnel & Attribution System",
    client: "Velox Commerce",
    category: "Digital Marketing",
    year: "2025",
    duration: "4 weeks",
    tagline: "Technical SEO overhaul, paid landing system, and server-side tracking.",
    summary:
      "Redesigned the acquisition funnel, implemented programmatic SEO landing pages, and deployed server-side conversion tracking to lower customer acquisition cost.",
    metrics: [
      { label: "Conversion Rate", value: "+38%" },
      { label: "Blended CAC", value: "-29%" },
      { label: "Organic Traffic", value: "3.2x" },
    ],
    stack: ["Next.js", "Technical SEO", "GA4 Server-Side", "Meta CAPI", "PostHog"],
    liveUrl: "https://example.com",
    problem:
      "Rising ad costs and broken client-side pixel tracking meant Velox couldn't tell which campaigns drove actual revenue, while generic landing pages converted below 1.4%.",
    architecture: [
      "Audited funnel drop-offs using PostHog session recordings and rebuilt 12 intent-matched landing pages.",
      "Deployed server-side Google Analytics 4 and Meta Conversions API (CAPI) to recover 27% of previously lost attribution data.",
      "Created a programmatic SEO architecture targeting high-intent comparison and integration keywords.",
    ],
    results: [
      "Lifted landing page conversion rate from 1.4% to 2.3% (+38% relative improvement).",
      "Reduced blended Customer Acquisition Cost (CAC) by 29% over two billing cycles.",
      "Grew non-branded organic search traffic 3.2x in 90 days.",
    ],
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: "01",
    category: "Full-Stack",
    title: "Full-Stack Engineering",
    description:
      "Production web applications, SaaS MVPs, and internal tools built for speed, clean architecture, and long-term maintainability.",
    deliverables: [
      "Custom Next.js / React web applications",
      "REST & GraphQL APIs, auth & database design",
      "Stripe billing, admin dashboards & CMS setup",
      "Performance optimization & Core Web Vitals",
    ],
    tools: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind"],
  },
  {
    number: "02",
    category: "AI & Automation",
    title: "AI & Workflow Automation",
    description:
      "Practical AI systems and connected automations that eliminate manual bottlenecks, qualify leads, and scale operations.",
    deliverables: [
      "Custom LLM agents & RAG knowledge pipelines",
      "CRM, Slack & email workflow orchestration",
      "Automated data scraping, enrichment & reporting",
      "Human-in-the-loop approval dashboards",
    ],
    tools: ["OpenAI / Gemini", "Python", "n8n", "Make", "Supabase"],
  },
  {
    number: "03",
    category: "Digital Marketing",
    title: "Growth & Digital Marketing",
    description:
      "Data-backed acquisition systems that turn traffic into measurable pipeline—combining technical SEO, landing pages, and clean attribution.",
    deliverables: [
      "High-converting landing pages & A/B testing",
      "Technical SEO & programmatic content architecture",
      "Server-side analytics (GA4, PostHog, Meta CAPI)",
      "Paid acquisition funnel strategy & CRO audits",
    ],
    tools: ["Technical SEO", "PostHog", "GA4", "Meta CAPI", "CRO"],
  },
];
