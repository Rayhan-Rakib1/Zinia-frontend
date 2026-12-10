import Link from "next/link";
import type { Metadata } from "next";
import { createPageMetadata, SITE_URL, jsonLdScriptValue } from "@/lib/seo";
import {
  BUSINESS_ADDRESS,
  PUBLISH_DATE_DISPLAY,
  SUPPORT_EMAIL,
  SUPPORT_HOURS,
  SUPPORT_MAILTO,
  SUPPORT_PHONE_DISPLAY,
  SUPPORT_PHONE_HREF,
} from "@/lib/site-info";

export const metadata: Metadata = createPageMetadata({
  title: "Business Information | Zinnia Bangladesh",
  description:
    "Official Zinnia Bangladesh business information, including website, business type, payment availability, delivery area, support email, phone, hours, and address.",
  path: "/business-info",
});

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: `${SITE_URL}/business-info`,
  name: "Zinnia Bangladesh Business Information",
  description: "Official business information for Zinnia Bangladesh.",
};

const businessRows = [
  ["Brand Name", "Zinnia"],
  ["Website", "zinniabd.com"],
  ["Business Type", "Online fashion retail store"],
  ["Payment Available", "Cash on Delivery (COD) for eligible orders"],
  ["Delivery Area", "Serviceable locations across Bangladesh"],
  ["Email", SUPPORT_EMAIL],
  ["Phone / WhatsApp", SUPPORT_PHONE_DISPLAY],
  ["Support Hours", SUPPORT_HOURS],
  ["Business Address", BUSINESS_ADDRESS],
];

export default function BusinessInfoPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScriptValue(businessJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-primary">Home</Link>
          </li>
          <li aria-hidden>/</li>
          <li className="font-medium text-foreground">Business Information</li>
        </ol>
      </nav>

      <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">Business Information</h1>
      <p className="mt-3 text-sm text-muted-foreground">Last updated: {PUBLISH_DATE_DISPLAY}</p>
      <p className="mt-6 text-base leading-relaxed text-muted-foreground">
        Zinnia is an online fashion retail store serving customers through zinniabd.com.
      </p>

      <div className="mt-8 overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-left text-sm">
          <thead className="bg-secondary/40">
            <tr>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Information</th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Details</th>
            </tr>
          </thead>
          <tbody>
            {businessRows.map(([label, value], index) => (
              <tr key={label} className={index % 2 === 0 ? "bg-background" : "bg-secondary/20"}>
                <td className="px-4 py-3 font-medium text-foreground">{label}</td>
                <td className="px-4 py-3 text-muted-foreground">
                  {label === "Email" ? (
                    <a href={SUPPORT_MAILTO} className="text-primary hover:underline">{value}</a>
                  ) : label === "Phone / WhatsApp" ? (
                    <a href={SUPPORT_PHONE_HREF} className="text-primary hover:underline">{value}</a>
                  ) : (
                    value
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="mt-10 space-y-4 text-base leading-relaxed text-muted-foreground">
        <p>
          For delivery, returns, refunds, privacy, and customer complaints, please review our relevant policy pages or
          contact us through the official details above.
        </p>
        <p>
          Important: We do not request advance payment through unofficial contact numbers or personal messages. Never
          share your OTP, PIN, or account password with anyone.
        </p>
      </section>
    </main>
  );
}
