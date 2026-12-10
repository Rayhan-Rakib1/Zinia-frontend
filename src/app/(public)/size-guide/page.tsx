import Link from "next/link";
import type { Metadata } from "next";
import { createPageMetadata, SITE_URL, jsonLdScriptValue } from "@/lib/seo";
import { getShopUrl } from "@/lib/urls";
import {
  SUPPORT_EMAIL,
  SUPPORT_HOURS,
  SUPPORT_MAILTO,
  SUPPORT_PHONE_DISPLAY,
  SUPPORT_PHONE_HREF,
} from "@/lib/site-info";

export const metadata: Metadata = createPageMetadata({
  title: "Size Guide | Zinnia Bangladesh",
  description:
    "Use Zinnia Bangladesh's size guide for kurtis, stitched salwar kameez, sarees, unstitched sets, men's panjabi, and kidswear.",
  path: "/size-guide",
});

const sizeGuideJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: `${SITE_URL}/size-guide`,
  name: "Zinnia Bangladesh Size Guide",
  description: "Measurement guide and size charts for Zinnia Bangladesh clothing.",
};

const sizeCharts = [
  {
    title: "Women's Ready-to-Wear: Kurtis & Stitched Salwar Kameez",
    note: "The measurements below are body measurements in inches. For loose or relaxed styles, please check the fit note on the product page.",
    headers: ["Size", "Bust", "Waist", "Hip"],
    rows: [
      ["XS", '32"', '26"', '34"'],
      ["S", '34"', '28"', '36"'],
      ["M", '36"', '30"', '38"'],
      ["L", '38"', '32"', '40"'],
      ["XL", '40"', '34"', '42"'],
      ["XXL", '42"', '36"', '44"'],
    ],
  },
  {
    title: "Men's Panjabi",
    note: "Please use the product-specific measurement chart whenever available, as length and fit may vary by design.",
    headers: ["Size", "Chest", "Length", "Shoulder"],
    rows: [
      ["S", '36"', '27"', '17"'],
      ["M", '38"', '28"', '18"'],
      ["L", '40"', '29"', '19"'],
      ["XL", '42"', '30"', '20"'],
      ["XXL", '44"', '31"', '21"'],
    ],
  },
  {
    title: "Kidswear",
    note: "Age is only a general guide. For the best fit, choose a size based on the child's height and chest measurement.",
    headers: ["Size", "Approx. Age", "Height", "Chest"],
    rows: [
      ["2Y", "2 years", "92 cm", '21"'],
      ["4Y", "4 years", "104 cm", '23"'],
      ["6Y", "6 years", "116 cm", '25"'],
      ["8Y", "8 years", "128 cm", '27"'],
      ["10Y", "10 years", "140 cm", '29"'],
      ["12Y", "12 years", "152 cm", '31"'],
    ],
  },
];

export default function SizeGuidePage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScriptValue(sizeGuideJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-primary">Home</Link>
          </li>
          <li aria-hidden>/</li>
          <li className="font-medium text-foreground">Size Guide</li>
        </ol>
      </nav>

      <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">Size Guide</h1>
      <p className="mt-3 text-lg text-muted-foreground">
        Find the right fit for your Zinnia purchase using the size charts below. Measurements may vary slightly by
        design, fabric, and fit. Please check the product page for item-specific details before ordering.
      </p>

      <section className="mt-8 space-y-3 text-base leading-relaxed text-muted-foreground">
        <h2 className="text-xl font-semibold text-foreground">How to measure</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li><strong className="text-foreground">Bust / Chest:</strong> Measure around the fullest part of your chest.</li>
          <li><strong className="text-foreground">Waist:</strong> Measure around your natural waistline.</li>
          <li><strong className="text-foreground">Hip:</strong> Measure around the fullest part of your hips.</li>
          <li><strong className="text-foreground">Shoulder:</strong> Measure across the back from one shoulder edge to the other.</li>
          <li><strong className="text-foreground">Length:</strong> Measure from the top of the shoulder down to your preferred garment length.</li>
        </ul>
        <p className="text-sm italic">Tip: Use a soft measuring tape and keep it comfortably fitted, not too tight.</p>
      </section>

      <div className="mt-10 space-y-10">
        {sizeCharts.map((chart) => (
          <section key={chart.title}>
            <h2 className="text-xl font-semibold text-foreground">{chart.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{chart.note}</p>
            <div className="mt-4 overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-left text-sm">
                <thead className="bg-secondary/40">
                  <tr>
                    {chart.headers.map((header) => (
                      <th key={header} className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {chart.rows.map((row, rowIndex) => (
                    <tr key={row.join("-")} className={rowIndex % 2 === 0 ? "bg-background" : "bg-secondary/20"}>
                      {row.map((cell, cellIndex) => (
                        <td key={`${rowIndex}-${cellIndex}`} className="px-4 py-3 text-foreground">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>

      <section className="mt-12 space-y-4 text-base leading-relaxed text-muted-foreground">
        <h2 className="text-xl font-semibold text-foreground">Sarees &amp; unstitched sets</h2>
        <p>
          Sarees and unstitched three-piece sets do not follow standard ready-to-wear sizing. Please check the product
          page for fabric length, blouse piece details where included, stitched or unstitched information, and any
          available customisation details.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Between two sizes?</h2>
        <p>
          If you are between sizes, choose the larger size for a more relaxed fit. For fitted designs, please review the
          product-specific measurement and fit note before ordering.
        </p>

        <h2 className="text-xl font-semibold text-foreground">Need help choosing a size?</h2>
        <p>
          For size assistance, contact us before placing your order at{" "}
          <a href={SUPPORT_MAILTO} className="text-primary hover:underline">{SUPPORT_EMAIL}</a> or{" "}
          <a href={SUPPORT_PHONE_HREF} className="text-primary hover:underline">{SUPPORT_PHONE_DISPLAY}</a>.
          Support hours: {SUPPORT_HOURS}. Size exchanges are subject to our{" "}
          <Link href="/returns" className="text-primary hover:underline">Returns &amp; Exchanges Policy</Link>.
        </p>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href={getShopUrl()}
          className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Shop All Clothing
        </Link>
        <Link
          href="/contact"
          className="inline-flex h-11 items-center justify-center rounded-full border border-border bg-background px-6 text-sm font-medium text-foreground transition-colors hover:border-primary"
        >
          Ask About Fit
        </Link>
      </div>
    </main>
  );
}
