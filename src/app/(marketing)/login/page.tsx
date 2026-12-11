import type { Metadata } from "next";

import { buildPageMetadata } from "@/lib/page-metadata";
import { LoginPanel } from "./login-panel";

export const metadata: Metadata = buildPageMetadata({
  title: "Sign In",
  description: "Sign in to your Shribhuti Group workspace.",
  path: "/login",
  indexable: false,
});

/** LOGIN — server shell carrying metadata for the client sign-in panel. */
export default function LoginPage() {
  return <LoginPanel />;
}
