import { Cpu, GraduationCap, Package } from "lucide-react";

import { FeatureGrid } from "@/components/layout/page-primitives";
import { Section } from "@/components/ui/section";

const PILLARS = [
  {
    title: "AI Consulting and Automation",
    description: "Find where AI helps, then build and integrate it into your workflows.",
    icon: Cpu,
  },
  {
    title: "SaaS and Software",
    description:
      "Custom software shaped around how your business works, and group SaaS products built once and refined in production with real users.",
    icon: Package,
  },
  {
    title: "Virtual Internships",
    description:
      "Real projects and mentorship for students, with experience employers can verify.",
    icon: GraduationCap,
    action: { label: "Apply for an internship", href: "/internships" },
  },
];

/** The three things the group does, using the existing section/grid primitives. */
export function Pillars() {
  return (
    <Section
      id="what-we-do"
      eyebrow="What We Do"
      title="Intelligence, applied with precision."
      description="Three offerings for two audiences: software for business, and verifiable experience for students."
      rhythm="compact"
    >
      <FeatureGrid items={PILLARS} />
    </Section>
  );
}
