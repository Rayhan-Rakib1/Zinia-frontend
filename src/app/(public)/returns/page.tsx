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
  title: "Returns & Exchanges | Zinnia Bangladesh",
  description:
    "Read Zinnia Bangladesh's returns and exchanges policy, including the 7-day return window, eligible items, non-returnable products, delivery charges, and how to request help.",
  path: "/returns",
});

const returnsJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: `${SITE_URL}/returns`,
  name: "Zinnia Bangladesh Returns & Exchanges",
  description: "How to return or exchange a Zinnia Bangladesh order.",
};

export default function ReturnsPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScriptValue(returnsJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-primary">Home</Link>
          </li>
          <li aria-hidden>/</li>
          <li className="font-medium text-foreground">Returns &amp; Exchanges</li>
        </ol>
      </nav>

      <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
        Returns &amp; Exchanges
      </h1>
      <p className="mt-3 text-lg text-muted-foreground">
        We want you to be happy with your Zinnia purchase. Eligible items may be returned or exchanged within
        7 calendar days of delivery, subject to the conditions below.
      </p>

      <section className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
        <h2 className="text-xl font-semibold text-foreground">Eligible returns &amp; exchanges</h2>
        <p>You may request a return or exchange for an eligible item if it is:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Unworn, unwashed, and unused</li>
          <li>In its original condition with all tags attached</li>
          <li>Returned with the original packaging, where applicable</li>
          <li>Submitted with your order number or proof of purchase</li>
        </ul>
        <p>Eligible items may be returned for a size or colour issue, or if you change your mind after delivery.</p>

        <h2 className="text-xl font-semibold text-foreground">Damaged, defective, or incorrect items</h2>
        <p>
          If you receive a damaged, defective, or incorrect item, please contact us as soon as possible with your
          order number and clear photos of the issue. For approved cases caused by a Zinnia error, we will arrange
          the return or replacement and cover the applicable delivery charge.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Non-returnable items</h2>
        <p>The following items are not eligible for return or exchange due to hygiene or customisation reasons:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Innerwear and lingerie</li>
          <li>Customised or made-to-order items</li>
          <li>Items clearly marked Final Sale before purchase</li>
          <li>Free gifts or promotional items received with an order</li>
        </ul>
        <p>This restriction does not apply if an item is delivered damaged, defective, or incorrect.</p>

        <h2 className="text-xl font-semibold text-foreground">How to request a return or exchange</h2>
        <ol className="list-decimal space-y-2 pl-6">
          <li>
            Email <a href={SUPPORT_MAILTO} className="text-primary hover:underline">{SUPPORT_EMAIL}</a> within
            7 calendar days of delivery with your order number and reason for the request.
          </li>
          <li>Our support team will review your request and provide the return instructions.</li>
          <li>Pack the item securely with its tags and original packaging, where applicable.</li>
          <li>After we receive and inspect the item, we will confirm your exchange or approved refund.</li>
        </ol>
        <p>Please do not send an item back before receiving return instructions from our support team.</p>

        <h2 className="text-xl font-semibold text-foreground">Return &amp; exchange delivery charges</h2>
        <p>
          For damaged, defective, or incorrect items, Zinnia will cover the applicable return or replacement delivery
          charge. For size, colour, or change-of-mind returns and exchanges, the customer is responsible for the
          applicable delivery charge, unless a free-exchange offer is clearly shown on the product page or during checkout.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Exchanges</h2>
        <p>
          Exchanges are subject to product availability. If your requested size or colour is unavailable, you may
          request an eligible refund according to our <Link href="/refund" className="text-primary hover:underline">Refund Policy</Link>.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Need help?</h2>
        <p>
          For returns, exchanges, or product issues, contact us at{" "}
          <a href={SUPPORT_MAILTO} className="text-primary hover:underline">{SUPPORT_EMAIL}</a> or{" "}
          <a href={SUPPORT_PHONE_HREF} className="text-primary hover:underline">{SUPPORT_PHONE_DISPLAY}</a>.
          Support hours: {SUPPORT_HOURS}. We aim to review and resolve customer complaints and notify you of the
          outcome within 96 hours.
        </p>
      </section>
    </main>
  );
}
