import Link from "next/link";
import type { Metadata } from "next";
import { createPageMetadata, SITE_URL, jsonLdScriptValue } from "@/lib/seo";
import {
  PUBLISH_DATE_DISPLAY,
  SUPPORT_EMAIL,
  SUPPORT_HOURS,
  SUPPORT_MAILTO,
  SUPPORT_PHONE_DISPLAY,
  SUPPORT_PHONE_HREF,
} from "@/lib/site-info";

export const metadata: Metadata = createPageMetadata({
  title: "Payment Methods | Zinnia Bangladesh",
  description:
    "Learn about Zinnia Bangladesh's available payment method, Cash on Delivery, COD availability, payment safety, and refunds for COD orders.",
  path: "/payment-methods",
});

const paymentJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: `${SITE_URL}/payment-methods`,
  name: "Zinnia Bangladesh Payment Methods",
  description: "Available payment methods and payment safety information for Zinnia Bangladesh.",
};

export default function PaymentMethodsPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScriptValue(paymentJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-primary">Home</Link>
          </li>
          <li aria-hidden>/</li>
          <li className="font-medium text-foreground">Payment Methods</li>
        </ol>
      </nav>

      <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">Payment Methods</h1>
      <p className="mt-3 text-sm text-muted-foreground">Last updated: {PUBLISH_DATE_DISPLAY}</p>

      <section className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
        <p>
          At Zinnia, we aim to keep payments simple and transparent. The available payment method for your order will
          be shown before you confirm your purchase.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Cash on Delivery (COD)</h2>
        <p>
          Cash on Delivery (COD) is currently available for eligible orders delivered to serviceable locations across
          Bangladesh. With COD, you pay the confirmed order total when your parcel is delivered.
        </p>
        <p>Your final payable amount may include:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Product price</li>
          <li>Applicable delivery charge</li>
          <li>Any confirmed discount or free shipping offer</li>
        </ul>
        <p>The final amount will be shown before your order is confirmed.</p>

        <h2 className="text-xl font-semibold text-foreground">COD availability</h2>
        <p>Cash on Delivery may depend on your delivery location, courier service availability, order verification, and any order-specific limitation shown before confirmation.</p>
        <p>If COD is unavailable for your address or order, our support team will inform you before dispatch.</p>

        <h2 className="text-xl font-semibold text-foreground">Payment at delivery</h2>
        <p>
          Please pay only the confirmed amount shown in your order information. Opening, trying on, or inspecting a
          product before payment is subject to courier rules and is available only where clearly stated by us.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Online payment methods</h2>
        <p>
          At present, online payment methods such as bKash, Nagad, and debit or credit cards are not available at
          checkout. When additional payment methods become available, they will be clearly displayed during checkout,
          and this page will be updated accordingly.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Refunds for COD orders</h2>
        <p>
          For an approved refund on a Cash on Delivery order, we may issue the refund through a method confirmed with
          you, such as a bank transfer or mobile financial service transfer. Please review our{" "}
          <Link href="/refund" className="text-primary hover:underline">Refund Policy</Link> for refund eligibility
          and processing timelines.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Payment safety</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>Do not send an advance payment unless an official payment option is clearly shown on our website.</li>
          <li>Do not share OTPs, PINs, or account passwords with anyone claiming to represent Zinnia.</li>
        </ul>

        <h2 className="text-xl font-semibold text-foreground">Need help?</h2>
        <p>
          For payment or order-related questions, contact us at{" "}
          <a href={SUPPORT_MAILTO} className="text-primary hover:underline">{SUPPORT_EMAIL}</a> or{" "}
          <a href={SUPPORT_PHONE_HREF} className="text-primary hover:underline">{SUPPORT_PHONE_DISPLAY}</a>.
          Support hours: {SUPPORT_HOURS}.
        </p>
        <p>
          You may also review our <Link href="/shipping" className="text-primary hover:underline">Delivery &amp; Shipping Policy</Link>,{" "}
          <Link href="/returns" className="text-primary hover:underline">Returns &amp; Exchanges Policy</Link>, and{" "}
          <Link href="/refund" className="text-primary hover:underline">Refund Policy</Link> before placing an order.
        </p>
      </section>
    </main>
  );
}
