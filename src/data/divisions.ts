import { Cpu, FlaskConical, GraduationCap, Rocket, type LucideIcon } from "lucide-react";

export type DivisionKey = "technology" | "internships" | "labs" | "ventures";

export type DeliveryModelKey =
  | "ai-consulting"
  | "custom-software"
  | "saas-products"
  | "ai-as-a-service"
  | "automation-as-a-service";

export interface DeliveryModel {
  key: DeliveryModelKey;
  index: string;
  name: string;
  body: string;
}

/**
 * The group's delivery models — the same typed source that feeds the
 * `/technology` "How we deliver" cards and the Service JSON-LD, so the models
 * can grow without copy edits elsewhere. AI Consulting leads as the entry
 * point; the other four models keep their existing copy, only reindexed.
 */
export const DELIVERY_MODELS: DeliveryModel[] = [
  {
    key: "ai-consulting",
    index: "01",
    name: "AI Consulting",
    body:
      "Assessment, roadmap, and pilot. Find where AI genuinely helps your business before you build.",
  },
  {
    key: "custom-software",
    index: "02",
    name: "Custom Software",
    body:
      "Applications shaped around how your business actually works, engineered for the decade, not the demo.",
  },
  {
    key: "saas-products",
    index: "03",
    name: "SaaS Products",
    body:
      "Subscription products from the group, built once and refined in production with real users.",
  },
  {
    key: "ai-as-a-service",
    index: "04",
    name: "AI-as-a-Service",
    body:
      "Agents, retrieval, and decision support delivered as a managed service, with audit trails, cost lines, and human oversight.",
  },
  {
    key: "automation-as-a-service",
    index: "05",
    name: "Automation-as-a-Service",
    body:
      "Workflows designed, run, and monitored for you, from request to resolution across the systems you already own.",
  },
];

export interface Service {
  slug: string;
  name: string;
  line: string;
  body: string;
  tags: string[];
  href: string;
  order: number;
}

/**
 * SHRIBHUTI TECHNOLOGIES services — the single typed source for the entry
 * service page, cards, nav, footer, sitemap, JSON-LD and links. Every
 * consumer reads from here; nothing is hard-coded twice.
 */
export const SERVICES: Service[] = [
  {
    slug: "ai-consulting",
    name: "AI Consulting",
    line: "Find where AI genuinely helps, then pilot and integrate it.",
    body:
      "We help businesses decide where AI fits in their operations, then design, pilot, and integrate it into the systems they already run — with clear controls and human oversight throughout.",
    tags: ["AI Consulting", "Assessment", "Roadmap", "Pilot", "Integration"],
    href: "/technology/ai-consulting",
    order: 1,
  },
];

export type DivisionStatus = "active" | "early";

export interface Division {
  key: DivisionKey;
  index: string;
  name: string;
  shortName: string;
  headline: string;
  mandate: string;
  body: string;
  capabilities: string[];
  href: string;
  cta: string;
  icon: LucideIcon;
  status: DivisionStatus;
}

/**
 * The group's division cards and directory. Add a future venture here and the
 * homepage, companies page, division links, and navigation pick it up without
 * a layout or component change.
 */
export const DIVISIONS: Division[] = [
  {
    key: "technology",
    index: "01",
    name: "Shribhuti Technologies",
    shortName: "Technologies",
    headline: "AI software and intelligent automation for business.",
    mandate: "Intelligent systems, built to operate.",
    body: "AI software, SaaS, AI-as-a-Service, and Automation-as-a-Service for businesses and individuals, engineered for production with clear controls and human oversight.",
    capabilities: ["AI Consulting", "AI Software", "SaaS", "AI-as-a-Service", "Automation-as-a-Service", "Integration"],
    href: "/technology",
    cta: "Explore Technology",
    icon: Cpu,
    status: "active",
  },
  {
    key: "internships",
    index: "02",
    name: "Shribhuti Internships",
    shortName: "Internships",
    headline: "Real projects. Real mentorship. Verifiable experience.",
    mandate: "Turn learning into experience that can be checked.",
    body: "Virtual internships and career-readiness programs for students, built around real projects, mentorship, and credentials that employers can verify.",
    capabilities: ["AI/ML", "Web", "Data", "Automation"],
    href: "/internships",
    cta: "Apply for an internship",
    icon: GraduationCap,
    status: "active",
  },
  {
    key: "labs",
    index: "03",
    name: "Shribhuti Labs",
    shortName: "Labs",
    headline: "Research that becomes product.",
    mandate: "Turn careful research into useful products.",
    body: "The group's exploration arm — prototypes, experiments, and product research where ideas are pressure-tested before they become ventures.",
    capabilities: ["Research", "Product Experiments", "Prototyping"],
    href: "/labs",
    cta: "Visit Labs",
    icon: FlaskConical,
    status: "active",
  },
  {
    key: "ventures",
    index: "04",
    name: "Shribhuti Ventures",
    shortName: "Ventures",
    headline: "New companies, built on proven systems.",
    mandate: "Add new companies without adding new complexity.",
    body: "A growing group. Future ventures inherit the group's systems, talent, and way of working — and can be added to this directory without a redesign.",
    capabilities: ["Venture Formation", "Capital & Support", "Ecosystem Scaling"],
    href: "/ventures",
    cta: "Visit Ventures",
    icon: Rocket,
    status: "active",
  },
];
