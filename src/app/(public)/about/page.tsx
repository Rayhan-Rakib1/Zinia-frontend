import Link from "next/link";
import type { Metadata } from "next";
import { createPageMetadata, SITE_URL, jsonLdScriptValue } from "@/lib/seo";
import { getCategoryUrl, getShopUrl } from "@/lib/urls";
import {
  SUPPORT_EMAIL,
  SUPPORT_HOURS,
  SUPPORT_MAILTO,
  SUPPORT_PHONE_DISPLAY,
  SUPPORT_PHONE_HREF,
} from "@/lib/site-info";

export const metadata: Metadata = createPageMetadata({
  title: "About Us | Zinnia Bangladesh",
  description:
    "Zinnia is an online fashion store offering sarees, salwar kameez, kurtis, three-piece sets, panjabi, menswear, and kidswear across Bangladesh.",
  path: "/about",
});

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: `${SITE_URL}/about`,
  name: "About Zinnia Bangladesh",
  description:
    "Zinnia Bangladesh is an online fashion store offering traditional and everyday clothing for shoppers across Bangladesh.",
  isPartOf: {
    "@type": "WebSite",
    url: SITE_URL,
    name: "Zinnia",
  },
};

const categoryLinks = [
  { label: "Women's Fashion", href: getCategoryUrl(["women"]) },
  { label: "Men's Fashion", href: getCategoryUrl(["men"]) },
  { label: "Kidswear", href: getCategoryUrl(["kids"]) },
  { label: "New Arrivals", href: getShopUrl() },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScriptValue(aboutJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-primary">Home</Link>
          </li>
          <li aria-hidden>/</li>
          <li className="font-medium text-foreground">About Us</li>
        </ol>
      </nav>

      <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">About Us</h1>
      <p className="mt-3 text-lg text-muted-foreground">
        Zinnia is an online fashion store offering traditional and everyday clothing for shoppers across Bangladesh.
      </p>

      <section className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
        <p>
          Our collection includes sarees, salwar kameez, kurtis, three-piece sets, panjabi, and selected fashion
          items for women, men, and kids. We focus on simple shopping, clear product information, and reliable
          customer support.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Our promise</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong className="text-foreground">Carefully selected products:</strong> We aim to offer clothing that
            is comfortable, stylish, and suitable for everyday and occasion wear.
          </li>
          <li>
            <strong className="text-foreground">Clear pricing:</strong> Product prices and applicable delivery
            charges are shown before you confirm your order.
          </li>
          <li>
            <strong className="text-foreground">Cash on Delivery:</strong> COD is currently available for eligible orders.
          </li>
          <li>
            <strong className="text-foreground">Easy returns:</strong> Eligible items may be returned or exchanged
            according to our <Link href="/returns" className="text-primary hover:underline">Returns &amp; Exchanges Policy</Link>.
          </li>
        </ul>

        <h2 className="text-xl font-semibold text-foreground">Delivery across Bangladesh</h2>
        <p>
          We deliver to serviceable locations across Bangladesh through our courier partners. Delivery availability,
          estimated time, and applicable shipping charge are confirmed before order completion. Please review our{" "}
          <Link href="/shipping" className="text-primary hover:underline">Delivery &amp; Shipping Policy</Link> for more information.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Shop our collections</h2>
        <p>Explore our available collections:</p>
      </section>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {categoryLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {item.label}
          </Link>
        ))}
      </div>

      <section className="mt-12 rounded-lg border border-border bg-secondary/30 p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-foreground">Need help?</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          For product, delivery, return, or order-related questions, contact us at{" "}
          <a href={SUPPORT_MAILTO} className="text-primary hover:underline">{SUPPORT_EMAIL}</a> or{" "}
          <a href={SUPPORT_PHONE_HREF} className="text-primary hover:underline">{SUPPORT_PHONE_DISPLAY}</a>.
          Support hours: {SUPPORT_HOURS}.
        </p>
      </section>
    </main>
  );
}
