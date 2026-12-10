import type { Metadata } from "next";
import { privateRobots } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Account Access",
  description: "Sign in or create a Zinnia customer account.",
  robots: privateRobots,
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return children;
}
