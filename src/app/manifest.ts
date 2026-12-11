import type { MetadataRoute } from "next";

/**
 * SHRIBHUTI GROUP — Web App Manifest.
 *
 * Enables PWA install-ability, splash screens, and themed browser chrome.
 * Generated at build time via Next.js App Router convention → `/manifest.webmanifest`.
 *
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/metadata/manifest
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SHRIBHUTI GROUP — Building What Comes Next.",
    short_name: "Shribhuti",
    description:
      "A technology-driven business group creating intelligent technology, developing practical talent, and building scalable ventures.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#06070B",
    theme_color: "#06070B",
    categories: ["business", "technology", "education"],
    icons: [
      {
        src: "/icons/favicon.svg",
        type: "image/svg+xml",
        sizes: "any",
      },
    ],
  };
}
