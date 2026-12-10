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
  title: "Complaint Resolution | Zinnia Bangladesh",
  description:
    "Learn how Zinnia Bangladesh handles customer complaints about products, delivery, returns, refunds, payments, order confirmation, and service concerns.",
  path: "/complaint-resolution",
});

const complaintJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: `${SITE_URL}/complaint-resolution`,
  name: "Zinnia Bangladesh Complaint Resolution",
  description: "How Zinnia Bangladesh reviews and resolves customer complaints.",
};

export default function ComplaintResolutionPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScriptValue(complaintJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-primary">Home</Link>
          </li>
          <li aria-hidden>/</li>
          <li className="font-medium text-foreground">Complaint Resolution</li>
        </ol>
      </nav>

      <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">Complaint Resolution</h1>
      <p className="mt-3 text-sm text-muted-foreground">Last updated: {PUBLISH_DATE_DISPLAY}</p>

      <section className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
        <p>
          At Zinnia Bangladesh, we value our customers and aim to resolve order-related concerns fairly and promptly.
          You may contact us about a product, delivery, return, refund, or service issue using the details below.
        </p>

        <h2 className="text-xl font-semibold text-foreground">What you can contact us about</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>Damaged, defective, or incorrect products</li>
          <li>Missing items from your order</li>
          <li>Delivery delay or delivery-related issues</li>
          <li>Return, exchange, or refund requests</li>
          <li>Pricing, payment, or order confirmation issues</li>
          <li>Any concerns about our customer service</li>
        </ul>

        <h2 className="text-xl font-semibold text-foreground">How to submit a complaint</h2>
        <p>Please contact us with the following information:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Your full name</li>
          <li>Order number</li>
          <li>Phone number used for the order</li>
          <li>A clear description of the issue</li>
          <li>Photos or video, where relevant, for damaged, defective, or incorrect items</li>
        </ul>
        <p>
          Email <a href={SUPPORT_MAILTO} className="text-primary hover:underline">{SUPPORT_EMAIL}</a> or call{" "}
          <a href={SUPPORT_PHONE_HREF} className="text-primary hover:underline">{SUPPORT_PHONE_DISPLAY}</a>. Support
          hours: {SUPPORT_HOURS}. You may send an email at any time. Requests are reviewed during our stated support hours.
        </p>

        <h2 className="text-xl font-semibold text-foreground">How we handle complaints</h2>
        <p>After receiving your complaint, we will:</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Review your order details and the information provided.</li>
          <li>Contact you if additional details are needed.</li>
          <li>Confirm the appropriate solution, such as replacement, exchange, return, refund, or other support.</li>
          <li>Notify you through phone, email, or SMS.</li>
        </ol>
        <p>
          We will keep a record of customer complaints and aim to arrange a resolution and notify you within 96 hours
          of receiving a complete complaint.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Product issues</h2>
        <p>
          If you receive a damaged, defective, or incorrect product, please contact us as soon as possible with clear
          photos or a video. For an approved issue caused by Zinnia or delivery handling, we will arrange an appropriate
          replacement, return, or refund according to our Returns &amp; Exchanges Policy and Refund Policy.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Delivery issues</h2>
        <p>
          If your order is delayed, undelivered, or cannot be delivered to your address, please contact us with your
          order number. Delivery times may be affected by courier limitations, public holidays, weather conditions, or
          remote-area availability. Please review our{" "}
          <Link href="/shipping" className="text-primary hover:underline">Delivery &amp; Shipping Policy</Link> for more information.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Returns, exchanges &amp; refunds</h2>
        <p>
          Eligible returns and exchanges are subject to our{" "}
          <Link href="/returns" className="text-primary hover:underline">Returns &amp; Exchanges Policy</Link>.
          Approved refunds are processed according to our{" "}
          <Link href="/refund" className="text-primary hover:underline">Refund Policy</Link>. Submitting a complaint
          does not automatically approve a return, exchange, or refund; each request is reviewed according to the
          applicable policy.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Your privacy &amp; safety</h2>
        <p>
          Please do not share your account password, OTP, PIN, or any unnecessary financial information when submitting
          a complaint. We will use the information you provide only to review and resolve your issue, maintain necessary
          records, and comply with applicable requirements. Please review our{" "}
          <Link href="/privacy-policy" className="text-primary hover:underline">Privacy &amp; Cookie Policy</Link> for more information.
        </p>

        <h2 className="text-xl font-semibold text-foreground">External complaint option</h2>
        <p>
          We hope to resolve your concern directly and fairly. However, customers may also seek remedies available
          under applicable laws of Bangladesh. For consumer complaints, you may contact the Directorate of National
          Consumer Rights Protection (DNCRP) through its consumer hotline: 16121.
        </p>
      </section>
    </main>
  );
}
