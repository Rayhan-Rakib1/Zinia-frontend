import Link from "next/link";
import type { Metadata } from "next";
import { createPageMetadata, SITE_URL, jsonLdScriptValue } from "@/lib/seo";
import {
  SUPPORT_EMAIL,
  SUPPORT_HOURS,
  SUPPORT_MAILTO,
  SUPPORT_PHONE_DISPLAY,
  SUPPORT_PHONE_HREF,
} from "@/lib/site-info";

export const metadata: Metadata = createPageMetadata({
  title: "Delivery & Shipping Across Bangladesh | Zinnia Bangladesh",
  description:
    "Zinnia Bangladesh delivers to serviceable addresses across Bangladesh. See delivery coverage, estimated timelines, shipping charges, COD information, and tracking support.",
  path: "/shipping",
});

const shippingJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: `${SITE_URL}/shipping`,
  name: "Zinnia Bangladesh Delivery & Shipping",
  description: "Delivery coverage, estimated timelines, shipping charges, and tracking support for Zinnia Bangladesh.",
};

const deliveryZones = [
  { zone: "Inside Dhaka", timeline: "1-2 business days", charge: "৳130", freeShipping: "Shown at checkout" },
  { zone: "Dhaka Suburbs", timeline: "2-3 business days", charge: "৳130", freeShipping: "Shown at checkout" },
  { zone: "Major Cities", timeline: "2-4 business days", charge: "৳130", freeShipping: "Shown at checkout" },
  { zone: "Other Districts", timeline: "3-5 business days", charge: "৳130", freeShipping: "Shown at checkout" },
  { zone: "Remote / Hard-to-Reach Areas", timeline: "4-7 business days", charge: "Shown at checkout", freeShipping: "Not available unless shown at checkout" },
];

export default function ShippingPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScriptValue(shippingJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-primary">Home</Link>
          </li>
          <li aria-hidden>/</li>
          <li className="font-medium text-foreground">Delivery &amp; Shipping</li>
        </ol>
      </nav>

      <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
        Delivery &amp; Shipping
      </h1>
      <p className="mt-3 text-lg text-muted-foreground">
        We deliver Zinnia orders to serviceable addresses across Bangladesh through our courier partners.
        Checkout will show delivery availability, estimated delivery time, and the shipping charge for your address.
      </p>

      <section className="mt-8 space-y-4 text-base leading-relaxed text-muted-foreground">
        <h2 className="text-xl font-semibold text-foreground">Delivery coverage</h2>
        <p>
          We currently deliver to addresses supported by our courier partners across Bangladesh, including Dhaka
          and locations outside Dhaka. Delivery availability for remote or hard-to-reach locations may vary and
          will be confirmed during checkout or order confirmation.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Estimated delivery time &amp; shipping charges</h2>
        <p>
          The estimates below include up to 1 business day of order processing. Delivery times may vary depending
          on your address, courier coverage, public holidays, weather conditions, or other circumstances outside
          our control.
        </p>
      </section>

      <div className="mt-6 overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-left text-sm">
          <thead className="bg-secondary/40">
            <tr>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Delivery Zone</th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Estimated Delivery Time</th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Delivery Charge</th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Free Shipping</th>
            </tr>
          </thead>
          <tbody>
            {deliveryZones.map((row, index) => (
              <tr key={row.zone} className={index % 2 === 0 ? "bg-background" : "bg-secondary/20"}>
                <td className="px-4 py-3 font-medium text-foreground">{row.zone}</td>
                <td className="px-4 py-3 text-foreground">{row.timeline}</td>
                <td className="px-4 py-3 text-muted-foreground">{row.charge}</td>
                <td className="px-4 py-3 text-muted-foreground">{row.freeShipping}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="mt-10 space-y-4 text-base leading-relaxed text-muted-foreground">
        <p>
          Major cities include Chattogram, Sylhet, Khulna, and Rajshahi. Business days are Saturday to Thursday,
          excluding public holidays. The final delivery charge, including any free-shipping offer, will always be
          shown before you confirm your order.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Payment method currently available</h2>
        <p>
          Cash on Delivery (COD) is currently available for eligible orders. You will pay the confirmed order total,
          including any applicable delivery charge, when your order is delivered. Additional online payment methods
          will be shown at checkout only after they become available.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Order processing &amp; dispatch</h2>
        <p>
          After your order is confirmed, we normally prepare it for dispatch within 1 business day. Once the order is
          handed over to our courier partner, we will send dispatch or tracking information through the channels used
          for your order. Where tracking is available, you may also track your order using your order number and phone
          number on our <Link href="/track-order" className="text-primary hover:underline">Track Order</Link> page.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Delivery delays or unavailable addresses</h2>
        <p>
          Delivery times are estimates and may be affected by public holidays, adverse weather, courier disruption,
          remote-area limitations, or other circumstances beyond our reasonable control. If delivery is not available
          for your address after order confirmation, we will contact you using the phone number or email provided with
          your order.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Need help with delivery?</h2>
        <p>
          For questions about delivery, shipping charges, or tracking, contact us at{" "}
          <a href={SUPPORT_MAILTO} className="text-primary hover:underline">{SUPPORT_EMAIL}</a> or{" "}
          <a href={SUPPORT_PHONE_HREF} className="text-primary hover:underline">{SUPPORT_PHONE_DISPLAY}</a>.
          Support hours: {SUPPORT_HOURS}.
        </p>
        <p>
          You may also review our <Link href="/returns" className="text-primary hover:underline">Returns &amp; Exchanges Policy</Link>{" "}
          and <Link href="/refund" className="text-primary hover:underline">Refund Policy</Link> before placing an order.
        </p>
      </section>
    </main>
  );
}
