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
  title: "Refund Policy | Zinnia Bangladesh",
  description:
    "Zinnia Bangladesh refund policy for eligible returns, damaged or incorrect items, COD refund methods, non-refundable items, and processing timelines.",
  path: "/refund",
});

const refundJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: `${SITE_URL}/refund`,
  name: "Zinnia Bangladesh Refund Policy",
  description: "When and how Zinnia Bangladesh issues refunds for returned orders.",
};

export default function RefundPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScriptValue(refundJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-primary">Home</Link>
          </li>
          <li aria-hidden>/</li>
          <li className="font-medium text-foreground">Refund Policy</li>
        </ol>
      </nav>

      <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
        Refund Policy
      </h1>
      <p className="mt-3 text-lg text-muted-foreground">
        At Zinnia, we aim to make refunds simple and transparent. Refunds are available for eligible returns,
        damaged or incorrect items, and orders that we are unable to fulfil.
      </p>

      <section className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
        <h2 className="text-xl font-semibold text-foreground">When you may receive a refund</h2>
        <p>You may be eligible for a refund if:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>You return an eligible item within 7 calendar days of delivery according to our Returns &amp; Exchanges Policy.</li>
          <li>You receive a damaged, defective, or incorrect item.</li>
          <li>We cancel your confirmed order or are unable to deliver it.</li>
        </ul>
        <p>All returned items are subject to inspection before a refund is approved.</p>

        <h2 className="text-xl font-semibold text-foreground">Refund amount</h2>
        <p>
          For an approved return due to size, colour, or change of mind, we will refund the eligible product price.
          Original delivery charges and return delivery charges are not refundable unless otherwise stated. If you
          receive a damaged, defective, or incorrect item, Zinnia will refund the eligible product price and applicable
          delivery charge, or arrange a replacement at no additional delivery cost.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Refund method for Cash on Delivery orders</h2>
        <p>
          Cash on Delivery is currently available for eligible orders. For an approved refund on a Cash on Delivery
          order, we will issue the refund through a method confirmed with you, such as bank transfer or mobile
          financial service transfer. Our support team may request the necessary refund information after your refund
          is approved.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Refund processing time</h2>
        <p>
          After we receive and inspect the returned item, approved refunds will be processed within 7 business days.
          The time required for the refund to appear in your account may depend on the receiving bank or mobile
          financial service provider.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Order cancellation</h2>
        <p>
          For Cash on Delivery orders cancelled before delivery, no refund is required because no payment has been
          collected. If a confirmed order cannot be delivered, our support team will contact you using the phone
          number or email provided with your order.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Non-refundable items</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>Innerwear and lingerie</li>
          <li>Customised or made-to-order items</li>
          <li>Items clearly marked Final Sale before purchase</li>
          <li>Free gifts or promotional items</li>
          <li>Items that have been worn, washed, used, damaged after delivery, or returned without original tags</li>
        </ul>
        <p>This restriction does not apply where an item was delivered damaged, defective, or incorrect.</p>

        <h2 className="text-xl font-semibold text-foreground">How to request a refund</h2>
        <p>
          To request a refund, email <a href={SUPPORT_MAILTO} className="text-primary hover:underline">{SUPPORT_EMAIL}</a>{" "}
          within the applicable return period with your order number, the reason for the refund request, and clear
          photos or video if the item is damaged, defective, or incorrect. Please do not send an item back before
          receiving return instructions from our support team.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Need help?</h2>
        <p>
          For refund-related questions, contact us at{" "}
          <a href={SUPPORT_MAILTO} className="text-primary hover:underline">{SUPPORT_EMAIL}</a> or{" "}
          <a href={SUPPORT_PHONE_HREF} className="text-primary hover:underline">{SUPPORT_PHONE_DISPLAY}</a>.
          Support hours: {SUPPORT_HOURS}. We aim to review and resolve customer complaints and notify you of the
          outcome within 72 hours.
        </p>
        <p>
          Please review our <Link href="/returns" className="text-primary hover:underline">Returns &amp; Exchanges Policy</Link>{" "}
          for return eligibility before requesting a refund.
        </p>
      </section>
    </main>
  );
}
