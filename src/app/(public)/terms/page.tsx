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
  title: "Terms & Conditions | Zinnia Bangladesh",
  description:
    "Zinnia Bangladesh terms and conditions covering orders, product information, prices, COD payment, delivery, cancellation, returns, refunds, and customer support.",
  path: "/terms",
});

const termsJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: `${SITE_URL}/terms`,
  name: "Zinnia Bangladesh Terms & Conditions",
  description: "Terms and conditions for shopping with Zinnia Bangladesh.",
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScriptValue(termsJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-primary">Home</Link>
          </li>
          <li aria-hidden>/</li>
          <li className="font-medium text-foreground">Terms &amp; Conditions</li>
        </ol>
      </nav>

      <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">Terms &amp; Conditions</h1>
      <p className="mt-3 text-sm text-muted-foreground">Last updated: {PUBLISH_DATE_DISPLAY}</p>

      <section className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
        <p>
          Welcome to Zinnia Bangladesh. By using our website or placing an order with us, you agree to the following
          terms and conditions.
        </p>

        <h2 className="text-xl font-semibold text-foreground">1. Orders &amp; confirmation</h2>
        <p>
          Placing an order on Zinnia Bangladesh is a request to purchase the selected product. Your order is confirmed
          only after you receive an order confirmation from us. We may cancel or decline an order if the product is
          unavailable, pricing or product information contains an error, delivery is unavailable for your address, or
          we reasonably suspect fraudulent or unauthorised activity.
        </p>
        <p>If we cancel a confirmed order, we will notify you using the contact information provided with your order.</p>

        <h2 className="text-xl font-semibold text-foreground">2. Product information</h2>
        <p>
          We aim to provide clear product descriptions, images, sizes, colours, materials, and pricing information.
          Actual product colour may vary slightly due to screen settings, lighting, or fabric variation. Please review
          the product description and <Link href="/size-guide" className="text-primary hover:underline">Size Guide</Link>{" "}
          before placing your order. We do not knowingly sell counterfeit or misrepresented products.
        </p>

        <h2 className="text-xl font-semibold text-foreground">3. Prices &amp; payment</h2>
        <p>
          All product prices are displayed in Bangladeshi Taka (BDT). Applicable delivery charges and any available
          discount or free shipping offer will be shown before you confirm your order. Cash on Delivery (COD) is
          currently available for eligible orders. Additional online payment methods will be displayed only after they
          become available at checkout.
        </p>

        <h2 className="text-xl font-semibold text-foreground">4. Delivery</h2>
        <p>
          We deliver to serviceable locations across Bangladesh through our courier partners. Estimated delivery time
          and applicable shipping charge depend on your location and will be shown before order confirmation. Delivery
          may take longer during public holidays, adverse weather, courier disruption, or for remote locations. Please
          read our <Link href="/shipping" className="text-primary hover:underline">Delivery &amp; Shipping Policy</Link> for full details.
        </p>

        <h2 className="text-xl font-semibold text-foreground">5. Order cancellation</h2>
        <p>
          You may request cancellation before your order is dispatched by contacting our support team as soon as possible.
          Once an order has been dispatched, cancellation may not be possible. After delivery, eligible items may be
          returned or exchanged according to our Returns &amp; Exchanges Policy. For Cash on Delivery orders cancelled
          before payment is collected, no refund is required.
        </p>

        <h2 className="text-xl font-semibold text-foreground">6. Returns, exchanges &amp; refunds</h2>
        <p>
          Eligible items may be returned or exchanged within 7 calendar days of delivery, subject to our policy
          conditions. Certain items, including innerwear, lingerie, customised items, free gifts, and items clearly
          marked Final Sale, are generally not eligible for return or exchange. This restriction does not apply if an
          item is delivered damaged, defective, or incorrect. Approved refunds are handled according to our{" "}
          <Link href="/refund" className="text-primary hover:underline">Refund Policy</Link>.
        </p>

        <h2 className="text-xl font-semibold text-foreground">7. Customer information &amp; account responsibility</h2>
        <p>
          You must provide an accurate name, phone number, delivery address, and other necessary order information.
          If you create an account, you are responsible for keeping your login details secure. Please contact us
          promptly if you believe your account or order information has been used without permission. Our collection
          and use of personal information are described in our{" "}
          <Link href="/privacy-policy" className="text-primary hover:underline">Privacy &amp; Cookie Policy</Link>.
        </p>

        <h2 className="text-xl font-semibold text-foreground">8. Website content &amp; intellectual property</h2>
        <p>
          All content on this website, including our logo, text, graphics, product presentation, and website design,
          belongs to Zinnia Bangladesh or is used with permission. You may not copy, reproduce, distribute, or
          commercially use our website content without written permission.
        </p>

        <h2 className="text-xl font-semibold text-foreground">9. Limitation of liability</h2>
        <p>
          We are not responsible for losses caused by events outside our reasonable control, such as courier disruption,
          natural disaster, internet failure, or unavoidable service interruption. Nothing in these Terms limits any
          rights or remedies available to customers under applicable laws of Bangladesh.
        </p>

        <h2 className="text-xl font-semibold text-foreground">10. Complaints &amp; customer support</h2>
        <p>
          For questions, complaints, or support regarding an order, contact us at{" "}
          <a href={SUPPORT_MAILTO} className="text-primary hover:underline">{SUPPORT_EMAIL}</a> or{" "}
          <a href={SUPPORT_PHONE_HREF} className="text-primary hover:underline">{SUPPORT_PHONE_DISPLAY}</a>.
          Support hours: {SUPPORT_HOURS}. We will maintain a process for reviewing complaints and aim to resolve and
          notify customers of the outcome within 96 hours.
        </p>

        <h2 className="text-xl font-semibold text-foreground">11. Changes to these terms</h2>
        <p>
          We may update these Terms when our products, payment methods, delivery services, or policies change. The
          latest version will always be available on this page with the updated date.
        </p>

        <h2 className="text-xl font-semibold text-foreground">12. Governing law</h2>
        <p>
          These Terms are governed by the applicable laws of the People&apos;s Republic of Bangladesh. Customers may
          seek remedies available under applicable consumer protection and other relevant laws of Bangladesh.
        </p>
      </section>
    </main>
  );
}
