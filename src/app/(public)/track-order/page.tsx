import type { Metadata } from "next";
import { Fraunces } from "next/font/google";

import { TrackOrderClient } from "@/components/order/TrackOrderClient";
import { createPageMetadata } from "@/lib/seo";

const trackDisplay = Fraunces({
  subsets: ["latin"],
  variable: "--font-track-display",
});

export const metadata: Metadata = createPageMetadata({
  title: "Track Order",
  description:
    "Track your Zinnia Bangladesh order as a guest using your order number or short code and phone number.",
  path: "/track-order",
});

export default function TrackOrderPage() {
  return (
    <div className={trackDisplay.variable}>
      <TrackOrderClient />
    </div>
  );
}
