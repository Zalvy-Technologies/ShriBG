/**
 * SHRIBHUTI GROUP — site-wide metadata & brand facts.
 * Single source of truth for SEO, Open Graph, Schema.org, and footer references.
 */
export const site = {
  name: "SHRIBHUTI GROUP",
  legalName: "Shribhuti Group",
  tagline: "Building What Comes Next.",
  description:
    "Shribhuti Group is a technology-driven business group building intelligent technology, practical talent, and scalable ventures — across Shribhuti Technologies, Education, Labs, and Ventures.",
  url: "https://shribhuti.com",
  locale: "en_US",
  themeColor: "#06070b",
  themeColorLight: "#fafaf9",
  founder: "Manikanta Suryasai Sunkara",
  founded: 2024,
  contact: {
    email: "hello@shribhuti.com",
    enterprise: "partners@shribhuti.com",
    education: "talent@shribhuti.com",
    phone: "+91 7893356284",
  },
  social: {
    x: "https://x.com/shribhuti",
    linkedin: "https://www.linkedin.com/company/shribhuti",
    github: "https://github.com/shribhuti",
    youtube: "https://www.youtube.com/@shribhuti",
    instagram: "https://www.instagram.com/shribhuti/",
  },
  ogImage: "/og/shribhuti-og.png",
  twitterHandle: "@shribhuti",
} as const;

export type Site = typeof site;
