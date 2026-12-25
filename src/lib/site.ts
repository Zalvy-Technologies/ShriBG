/**
 * SHRIBHUTI GROUP — site-wide metadata & brand facts.
 * Single source of truth for SEO, Open Graph, Schema.org, and footer references.
 */
export const site = {
  name: "SHRIBHUTI GROUP",
  legalName: "Shribhuti Group",
  tagline: "Building What Comes Next.",
  description:
    "Shribhuti Group is a premium technology and education company building AI software and intelligent automation for business, and virtual internships with real projects and mentorship for students.",
  locale: "en_US",
  themeColor: "#0B0B0F",
  themeColorLight: "#F7F3EA",
  founder: "Manikanta Suryasai Sunkara",
  contact: {
    email: "shribhutigroup@gmail.com",
    enterprise: "shribhutigroup@gmail.com",
    education: "shribhuti@gmail.com",
    phone: "+91 7893356284",
  },
  social: {
    x: "https://x.com/shribhutigroup",
    linkedin: "https://www.linkedin.com/company/shribhuti",
    github: "https://github.com/shribhuti",
    youtube: "https://www.youtube.com/@shribhutigroup",
    instagram: "https://www.instagram.com/shribhutigroup/",
  },
  ogImage: "/og/shribhuti-og.png",
  twitterHandle: "@shribhutigroup",
} as const;

export type Site = typeof site;
