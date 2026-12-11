import {
  Building2,
  Compass,
  Cpu,
  FlaskConical,
  GraduationCap,
  Rocket,
  type LucideIcon,
} from "lucide-react";

import type { NavGroup, NavItem, NavCta } from "@/types/nav";

export interface NavMega {
  label: string;
  href: string;
  groups: {
    label: string;
    items: { label: string; href: string; description: string; icon: LucideIcon }[];
  }[];
}

/**
 * SHRIBHUTI GROUP marketing navigation — a single typed structure shared
 * between the desktop header, the mobile drawer, and the footer.
 *
 * Information architecture mirrors the group itself: "The Group" is the
 * mega-menu directory (divisions + company links), and the bar carries the
 * four division routes at category level (Capabilities, Talent Programs,
 * Labs, Ventures). Every label maps to a real, indexable route — nothing
 * in this file may point at a redirect.
 */
export const megaNav: NavMega[] = [
  {
    label: "The Group",
    href: "/about",
    groups: [
      {
        label: "Divisions",
        items: [
          {
            label: "Shribhuti Technologies",
            href: "/technology",
            description: "AI systems, enterprise software, and automation.",
            icon: Cpu,
          },
          {
            label: "Shribhuti Education",
            href: "/education",
            description: "Industry-grade talent development and training.",
            icon: GraduationCap,
          },
          {
            label: "Shribhuti Labs",
            href: "/labs",
            description: "Research, invention, and product experiments.",
            icon: FlaskConical,
          },
          {
            label: "Shribhuti Ventures",
            href: "/ventures",
            description: "Founding and backing the group's next companies.",
            icon: Rocket,
          },
        ],
      },
      {
        label: "Company",
        items: [
          {
            label: "Who We Are",
            href: "/about",
            description: "Mission, vision, philosophy, and founder.",
            icon: Compass,
          },
          {
            label: "Our Companies",
            href: "/companies",
            description: "The full ecosystem at a glance.",
            icon: Building2,
          },
        ],
      },
    ],
  },
];

/** Top-level paths that appear as simple inline links. */
export const navRoutes: NavItem[] = [
  { label: "Capabilities", href: "/technology" },
  { label: "Talent Programs", href: "/education" },
  { label: "Labs", href: "/labs" },
  { label: "Ventures", href: "/ventures" },
  { label: "Insights", href: "/insights" },
];

/** CTA cluster rendered at the header tail. */
export const navCtas: NavCta[] = [
  { label: "Partner With Us", href: "/contact", variant: "primary" },
];

/** Footer navigation grouped by column. */
export const footerNav: NavGroup[] = [
  {
    label: "Group",
    items: [
      { label: "Who We Are", href: "/about" },
      { label: "Our Companies", href: "/companies" },
      { label: "Capabilities", href: "/technology" },
      { label: "Insights", href: "/insights" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    label: "Divisions",
    items: [
      { label: "Shribhuti Technologies", href: "/technology" },
      { label: "Shribhuti Education", href: "/education" },
      { label: "Shribhuti Labs", href: "/labs" },
      { label: "Shribhuti Ventures", href: "/ventures" },
    ],
  },
  {
    label: "Engage",
    items: [
      { label: "Partner With Us", href: "/contact" },
      { label: "Talent Programs", href: "/education" },
      { label: "Credential Verification", href: "/verify" },
      { label: "Ventures & Investment", href: "/ventures" },
    ],
  },
  {
    label: "Legal",
    items: [
      { label: "Privacy Policy", href: "/legal/privacy" },
      { label: "Terms of Service", href: "/legal/terms" },
      { label: "Data Processing (DPA)", href: "/legal/dpa" },
    ],
  },
];
