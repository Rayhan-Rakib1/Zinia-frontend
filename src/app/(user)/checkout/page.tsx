import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";
import { getCurrentCustomer } from "@/actions/auth/auth";
import { privateRobots } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Review your Zinnia cart and complete your shipping details.",
  robots: privateRobots,
  alternates: {
    canonical: "/checkout",
  },
};

export default async function CheckoutPage() {
  const customer = await getCurrentCustomer();

  return (
    <Suspense>
      <CheckoutClient isAuthenticated={Boolean(customer)} />
    </Suspense>
  );
}
