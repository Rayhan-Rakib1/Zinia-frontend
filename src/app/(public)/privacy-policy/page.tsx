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
  title: "Privacy & Cookie Policy | Zinnia Bangladesh",
  description:
    "Read Zinnia Bangladesh's Privacy & Cookie Policy, including customer data, COD refund information, cookies, Google Analytics, Meta Pixel, marketing choices, and contact details.",
  path: "/privacy-policy",
});

const privacyJsonLd = {
  "@context": "https://schema.org",
  "@type": "PrivacyPolicy",
  url: `${SITE_URL}/privacy-policy`,
  name: "Zinnia Bangladesh Privacy & Cookie Policy",
  description: "How Zinnia Bangladesh collects, uses, protects, and shares customer information.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScriptValue(privacyJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-primary">Home</Link>
          </li>
          <li aria-hidden>/</li>
          <li className="font-medium text-foreground">Privacy &amp; Cookie Policy</li>
        </ol>
      </nav>

      <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
        Privacy &amp; Cookie Policy
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">Last updated: {PUBLISH_DATE_DISPLAY}</p>

      <section className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
        <p>
          Zinnia respects your privacy. This Privacy &amp; Cookie Policy explains what information we collect, how we
          use it, how cookies and tracking technologies work on our website, and the choices available to you.
        </p>

        <h2 className="text-xl font-semibold text-foreground">1. Information we collect</h2>
        <p>When you visit our website, create an account, place an order, or contact us, we may collect:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Account and contact information, including your name, email address, phone number, and login information if you create an account.</li>
          <li>Order and delivery information, including products ordered, order number, delivery address, delivery instructions, and support messages.</li>
          <li>Payment and refund information for Cash on Delivery orders, including refund details such as a mobile financial service number or bank transfer details when needed.</li>
          <li>Website and usage information such as pages viewed, cart or checkout actions, device type, browser, operating system, traffic source, approximate location, and cookie consent preferences.</li>
        </ul>

        <h2 className="text-xl font-semibold text-foreground">2. How we use your information</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>Create and manage your account</li>
          <li>Confirm, process, and deliver your orders</li>
          <li>Provide delivery updates and customer support</li>
          <li>Handle returns, exchanges, and approved refunds</li>
          <li>Prevent fraud, misuse, or unauthorised activity</li>
          <li>Maintain website security and performance</li>
          <li>Understand how customers use our website</li>
          <li>Measure and improve Facebook and Instagram advertising performance through Meta Pixel</li>
          <li>Send promotional messages only when you have chosen to receive them</li>
          <li>Comply with applicable legal or record-keeping requirements</li>
        </ul>

        <h2 className="text-xl font-semibold text-foreground">3. Payment information</h2>
        <p>
          We currently accept Cash on Delivery (COD) for eligible orders. We do not collect online card or mobile
          wallet payment details at checkout unless an online payment option is clearly made available on our website
          in the future. If online payment methods are introduced later, this policy will be updated.
        </p>

        <h2 className="text-xl font-semibold text-foreground">4. Sharing your information</h2>
        <p>
          We do not sell your personal information. We may share necessary information with trusted service providers,
          including courier partners, website and technical service providers, Google Analytics where you allow
          analytics cookies, Meta Pixel where you allow advertising cookies, and government authorities or regulators
          where disclosure is required by applicable law. We share only the information reasonably necessary.
        </p>

        <h2 className="text-xl font-semibold text-foreground">5. Cookies &amp; tracking technologies</h2>
        <p>
          We use cookies and similar browser technologies to operate our website and, with your permission, to
          understand website activity and measure advertising performance.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong className="text-foreground">Essential cookies:</strong> Required for basic website functions such as
            cart activity, account sign-in, security, necessary preferences, and storing your cookie choices.
          </li>
          <li>
            <strong className="text-foreground">Analytics cookies:</strong> With your permission, Google Analytics may
            help us understand pages visited, products viewed, time spent on pages, device and browser information,
            referring source, and general website interactions.
          </li>
          <li>
            <strong className="text-foreground">Advertising cookies:</strong> With your permission, Meta Pixel may help
            measure advertising performance on Facebook and Instagram, including page views, product views, add-to-cart
            actions, checkout or purchase-related events, and technical identifiers used for advertising measurement.
          </li>
        </ul>
        <p>Google and Meta may process information received through their technologies according to their own privacy policies and settings.</p>

        <h2 className="text-xl font-semibold text-foreground">6. Your cookie choices</h2>
        <p>
          When you first visit our website, you can choose whether to allow optional analytics and advertising cookies.
          You may accept optional cookies, reject optional cookies, change your choices later through Cookie Settings,
          or delete and manage cookies through your browser settings. Rejecting optional cookies will not prevent you
          from browsing, adding products to your cart, or placing an order.
        </p>

        <h2 className="text-xl font-semibold text-foreground">7. Marketing communications</h2>
        <p>
          We may send promotional emails, SMS messages, or other marketing communications only when you have chosen to
          receive them or where otherwise permitted. You may stop receiving marketing communications at any time. Order
          confirmations, delivery updates, return communications, and customer support messages are service-related and
          may still be sent when necessary.
        </p>

        <h2 className="text-xl font-semibold text-foreground">8. Data security</h2>
        <p>
          We take reasonable steps to protect your personal information from unauthorised access, misuse, loss, or
          disclosure. However, no website, online service, or method of electronic transmission can be guaranteed to be
          completely secure.
        </p>

        <h2 className="text-xl font-semibold text-foreground">9. Data retention</h2>
        <p>
          We keep personal information only for as long as reasonably necessary to process and support your orders,
          maintain your account where applicable, manage returns, exchanges, refunds, or complaints, improve our services
          where appropriate, and meet legal, accounting, or record-keeping requirements.
        </p>

        <h2 className="text-xl font-semibold text-foreground">10. Your rights &amp; requests</h2>
        <p>
          You may contact us to request access to your personal information, correct inaccurate personal information,
          request deletion of eligible personal information, withdraw from marketing communications, ask questions about
          how your information is used, or change or withdraw your cookie preferences. Some information may need to be
          retained for legal, accounting, fraud-prevention, or order record-keeping purposes.
        </p>

        <h2 className="text-xl font-semibold text-foreground">11. Third-party services</h2>
        <p>
          Our website may use third-party services such as Google Analytics and Meta Pixel. These services may process
          information according to their respective privacy policies and user controls. Our website may also contain
          links to external websites or social media pages. We are not responsible for the privacy practices of websites
          that we do not operate.
        </p>

        <h2 className="text-xl font-semibold text-foreground">12. Changes to this policy</h2>
        <p>
          We may update this Privacy &amp; Cookie Policy when our website features, payment options, service providers,
          tracking tools, or legal obligations change. The latest version will always be published on this page with the
          updated date.
        </p>

        <h2 className="text-xl font-semibold text-foreground">13. Contact us</h2>
        <p>
          For privacy-related questions, cookie choices, or requests regarding your personal information, contact us at{" "}
          <a href={SUPPORT_MAILTO} className="text-primary hover:underline">{SUPPORT_EMAIL}</a> or{" "}
          <a href={SUPPORT_PHONE_HREF} className="text-primary hover:underline">{SUPPORT_PHONE_DISPLAY}</a>.
          Support hours: {SUPPORT_HOURS}. You may also use the{" "}
          <Link href="/contact" className="text-primary hover:underline">Contact Us</Link> page.
        </p>
      </section>
    </main>
  );
}
