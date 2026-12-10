import Link from "next/link";
import type { Metadata } from "next";
import { Clock, Headphones, Mail, MapPin, MessageCircle } from "lucide-react";
import { createPageMetadata, SITE_URL, jsonLdScriptValue } from "@/lib/seo";
import {
  BUSINESS_ADDRESS,
  SUPPORT_EMAIL,
  SUPPORT_HOURS,
  SUPPORT_MAILTO,
  SUPPORT_PHONE_DISPLAY,
  SUPPORT_PHONE_HREF,
} from "@/lib/site-info";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us | Zinnia Bangladesh",
  description:
    "Contact Zinnia Bangladesh customer support by email or phone for help with orders, sizing, delivery, returns, refunds, and product questions.",
  path: "/contact",
});

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: `${SITE_URL}/contact`,
  name: "Contact Zinnia Bangladesh",
  description: "Reach Zinnia Bangladesh customer support for orders, products, delivery, returns, and refunds.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I contact Zinnia Bangladesh customer support?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Email ${SUPPORT_EMAIL} or call ${SUPPORT_PHONE_DISPLAY}. Support hours are ${SUPPORT_HOURS}.`,
      },
    },
    {
      "@type": "Question",
      name: "What can I contact Zinnia Bangladesh about?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can contact Zinnia Bangladesh about orders, delivery, sizing, returns, exchanges, refunds, product issues, and payment questions.",
      },
    },
  ],
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScriptValue(contactJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScriptValue(faqJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-primary">Home</Link>
          </li>
          <li aria-hidden>/</li>
          <li className="font-medium text-foreground">Contact Us</li>
        </ol>
      </nav>

      <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
        Contact Us
      </h1>
      <p className="mt-3 text-lg text-muted-foreground">
        Questions about an order, product, delivery, return, refund, or size? Reach our support team using the
        official details below.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-6">
          <div className="flex items-center gap-3">
            <Mail className="size-5 text-primary" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-foreground">Email</h2>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Send order numbers, product questions, and support requests any time.
          </p>
          <a href={SUPPORT_MAILTO} className="mt-4 inline-block text-base font-medium text-primary hover:underline">
            {SUPPORT_EMAIL}
          </a>
        </div>

        <div className="rounded-lg border border-border bg-card p-6">
          <div className="flex items-center gap-3">
            <Headphones className="size-5 text-primary" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-foreground">Phone</h2>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Call during support hours for order, delivery, and product help.
          </p>
          <a href={SUPPORT_PHONE_HREF} className="mt-4 inline-block text-base font-medium text-primary hover:underline">
            {SUPPORT_PHONE_DISPLAY}
          </a>
        </div>

        <div className="rounded-lg border border-border bg-card p-6">
          <div className="flex items-center gap-3">
            <Clock className="size-5 text-primary" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-foreground">Support Hours</h2>
          </div>
          <p className="mt-4 text-base font-medium text-foreground">{SUPPORT_HOURS}</p>
          <p className="mt-3 text-sm text-muted-foreground">
            You may send an email at any time. Requests are reviewed during our stated support hours.
          </p>
        </div>

        <div className="rounded-lg border border-border bg-card p-6">
          <div className="flex items-center gap-3">
            <MapPin className="size-5 text-primary" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-foreground">Location</h2>
          </div>
          <p className="mt-4 text-base font-medium text-foreground">{BUSINESS_ADDRESS}</p>
          <p className="mt-3 text-sm text-muted-foreground">
            Zinnia is an online fashion retail store serving customers across Bangladesh.
          </p>
        </div>
      </div>

      <section className="mt-12 rounded-lg border border-border bg-secondary/30 p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <MessageCircle className="size-5 text-primary" aria-hidden="true" />
          <h2 className="text-xl font-semibold text-foreground">Common questions</h2>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">You may find an instant answer on these help pages:</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          <li>
            <Link href="/shipping" className="text-primary hover:underline">Delivery &amp; shipping</Link>
          </li>
          <li>
            <Link href="/returns" className="text-primary hover:underline">Returns &amp; exchanges</Link>
          </li>
          <li>
            <Link href="/refund" className="text-primary hover:underline">Refund policy</Link>
          </li>
          <li>
            <Link href="/payment-methods" className="text-primary hover:underline">Payment methods</Link>
          </li>
          <li>
            <Link href="/size-guide" className="text-primary hover:underline">Size guide</Link>
          </li>
          <li>
            <Link href="/complaint-resolution" className="text-primary hover:underline">Complaint resolution</Link>
          </li>
        </ul>
      </section>
    </main>
  );
}
