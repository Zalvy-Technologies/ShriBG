import { Cpu, GraduationCap, Package } from "lucide-react";

import { FeatureGrid } from "@/components/layout/page-primitives";
import { Section } from "@/components/ui/section";

const PILLARS = [
  {
    title: "AI and Automation Services",
    description:
      "AI-as-a-Service and Automation-as-a-Service — agents, retrieval, decision support, and workflows operated as managed services, with audit trails, cost lines, and human oversight.",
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
