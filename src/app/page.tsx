import type { Metadata } from "next";
import { Suspense } from "react";
import HomeBanner from "@/components/home/HomeBanner";
import TopSellingProducts from "@/components/home/TopSellingProducts";
import NewArrivalProducts, { NewArrivalProductsSkeleton } from "@/components/home/NewArrivalProducts";
import Marquee from "@/components/home/Marquee";
import FeaturedCategories from "@/components/home/FeaturedCategories";
import StyleLookbook from "@/components/home/StyleLookbook";
import { getBanners } from "@/actions/banners";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_KEYWORDS,
  DEFAULT_OG_IMAGE,
  DEFAULT_TITLE,
  HOMEPAGE_FAQS,
  SITE_LOCALE,
  SITE_NAME,
  SITE_URL,
  buildFaqJsonLd,
  jsonLdScriptValue,
} from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: {
    absolute: DEFAULT_TITLE,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: DEFAULT_KEYWORDS,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    type: "website",
    locale: SITE_LOCALE,
    siteName: SITE_NAME,
    url: SITE_URL,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: DEFAULT_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

/* ─── Static data ─────────────────────────────────────── */

const FEATURES = [
  {
    number: "01",
    tag: "Quality",
    title: "Quality Checked",
    description:
      "Every piece is meticulously inspected before dispatch to ensure fabric, stitching, finishing, and packaging exceed expectations.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
  {
    number: "02",
    tag: "Payments",
    title: "Cash on Delivery",
    description:
      "Shop with confidence and ease. Pay securely only when your beautiful garments arrive safely at your doorstep.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20" />
        <path d="M6 14h.01" />
      </svg>
    ),
  },
  {
    number: "03",
    tag: "Returns",
    title: "Effortless Returns",
    description:
      "Your satisfaction is our priority. If an item isn't quite right, our return and exchange process is delightfully simple.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
      </svg>
    ),
  },
  {
    number: "04",
    tag: "Support",
    title: "Dedicated Support",
    description:
      "Questions about sizing or delivery? Our dedicated styling and support team is always here to assist you promptly.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 13a9 9 0 0 1 18 0" />
        <path d="M5 13v4a2 2 0 0 0 2 2h1v-6H7a2 2 0 0 0-2 2" />
        <path d="M19 13v4a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2" />
        <path d="M16 19a4 4 0 0 1-4 3" />
        <path d="M12 22h-1" />
      </svg>
    ),
  },
];

/* ─── Page ────────────────────────────────────────────── */

export default async function Home() {
  const [bannerResult, lookbookResult] = await Promise.all([
    getBanners("hero_banner"),
    getBanners("lookbook_image"),
  ]);
  const banners = bannerResult.success ? bannerResult.data[0]?.banners ?? [] : [];
  const lookbookBanners = lookbookResult.success ? lookbookResult.data[0]?.banners ?? [] : [];

  const faqJsonLd = buildFaqJsonLd(HOMEPAGE_FAQS);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <h1 className="sr-only">
        Zinnia Bangladesh - Traditional and Modern Bangladeshi Fashion Online
      </h1>

      <div>
        <HomeBanner banners={banners} />

        {/* ── Marquee ─────────────────────────────────────── */}
        <Marquee />

        {/* ── Featured Categories ─────────────────────────── */}
        <FeaturedCategories />

        {/* ── Top Selling Products ─────────────────────── */}
        <TopSellingProducts />

        {/* ── New Arrival Products ─────────────────────── */}
        <Suspense fallback={<NewArrivalProductsSkeleton />}>
          <NewArrivalProducts />
        </Suspense>

        {/* ── Style Gallery / Lookbook ─────────────────────── */}
        <StyleLookbook banners={lookbookBanners} />

        {/* ── Features / Why Choose Us ────────────────────────────────────── */}
        <section
          id="features"
          aria-labelledby="features-heading"
          className="relative overflow-hidden border-y border-border bg-background px-4 py-24 sm:px-6 lg:px-[120px] xl:px-[120px]"
        >
          {/* Subtle noise/texture overlay for a premium feel */}
          <div className="pointer-events-none absolute inset-0 opacity-[0.015]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

          <div className="mx-auto max-w-7xl relative z-10">

            {/* Section header */}
            <div className="mx-auto max-w-2xl text-center mb-16 sm:mb-24">
              <p className="mb-4 inline-flex items-center justify-center space-x-2 text-[10px] font-bold uppercase tracking-[0.25em] text-primary">
                <span className="h-[1px] w-6 bg-primary/50"></span>
                <span>The Zinnia Standard</span>
                <span className="h-[1px] w-6 bg-primary/50"></span>
              </p>
              <h2
                id="features-heading"
                className="font-serif text-3xl md:text-4xl lg:text-4xl xl:text-5xl tracking-tight text-foreground leading-[1.1]"
              >
                Crafted with Love <span className="italic text-primary font-light">&</span> Tradition
              </h2>
              <p className="mt-6 text-sm md:text-base leading-relaxed text-muted-foreground max-w-xl mx-auto">
                We blend authentic materials with modern elegance, ensuring every piece you wear carries the rich heritage of Bangladeshi craftsmanship.
              </p>
            </div>

            {/* Feature grid */}
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
              {FEATURES.map((f) => (
                <div
                  key={f.tag}
                  className="group relative flex flex-col items-center text-center transition-all duration-300"
                >
                  <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/5 shadow-sm ring-1 ring-primary/15 transition-transform duration-500 group-hover:scale-105 group-hover:bg-primary group-hover:shadow-md group-hover:shadow-primary/15">
                    {/* Subtle glow effect behind icon */}
                    <div className="absolute inset-0 rounded-full bg-primary/10 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"></div>
                    <div className="relative text-primary transition-colors duration-300 group-hover:text-primary-foreground">
                      {f.icon}
                    </div>
                  </div>

                  <span className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                    {f.tag}
                  </span>

                  <h3 className="mb-3 text-lg font-semibold tracking-tight text-foreground">
                    {f.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-muted-foreground max-w-[280px]">
                    {f.description}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ── About / SEO Copy Section ─────────────────────── */}
        <section
          id="about-zinnia"
          aria-labelledby="about-heading"
          className="border-b border-border bg-secondary/30 px-4 py-20 sm:px-6 lg:px-[120px] xl:px-[120px]"
        >
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 inline-flex items-center justify-center space-x-2 text-[10px] font-bold uppercase tracking-[0.25em] text-primary">
              <span className="h-[1px] w-6 bg-primary/50"></span>
              <span>About Zinnia Bangladesh</span>
              <span className="h-[1px] w-6 bg-primary/50"></span>
            </p>
            <h2
              id="about-heading"
              className="font-serif text-3xl md:text-4xl tracking-tight text-foreground leading-[1.15]"
            >
              Bangladesh&apos;s Online Store for Traditional &amp; Modern Fashion
            </h2>
            <div className="mt-6 space-y-4 text-sm md:text-base leading-relaxed text-muted-foreground text-left md:text-center">
              <p>
                Zinnia is a Bangladesh-based online clothing store shipping authentic sarees, salwar kameez,
                kurtis, three-pieces, panjabi, menswear, kidswear, and curated fashion accessories to every
                district in the country. From heritage Jamdani and cotton sarees for festive occasions to
                everyday kurtis and polos built for the Bangladeshi climate, every collection is sourced from
                trusted local manufacturers and quality-checked before it leaves the warehouse.
              </p>
              <p>
                Customers across Dhaka, Chittagong, Sylhet, Khulna, Rajshahi, Barisal, Rangpur, and Mymensingh
                shop Zinnia for transparent pricing, cash on delivery, fast nationwide delivery, and a
                straightforward return policy. New collections launch every week, and our size guide plus
                fit notes on every product page make it easy to order with confidence from your phone or
                laptop.
              </p>
            </div>
          </div>
        </section>

        {/* ── FAQ Section ────────────────────────────────── */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="px-4 py-20 sm:px-6 lg:px-[120px] xl:px-[120px]"
        >
          <div className="mx-auto max-w-3xl">
            <div className="text-center mb-12">
              <p className="mb-4 inline-flex items-center justify-center space-x-2 text-[10px] font-bold uppercase tracking-[0.25em] text-primary">
                <span className="h-[1px] w-6 bg-primary/50"></span>
                <span>Frequently Asked Questions</span>
                <span className="h-[1px] w-6 bg-primary/50"></span>
              </p>
              <h2
                id="faq-heading"
                className="font-serif text-3xl md:text-4xl tracking-tight text-foreground leading-[1.15]"
              >
                Shopping with Zinnia
              </h2>
            </div>

            <div className="space-y-4">
              {HOMEPAGE_FAQS.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-border bg-card p-5 open:bg-secondary/40 transition-colors"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 text-base font-semibold text-foreground marker:hidden list-none">
                    <span>{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className="text-primary transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

      </div>

      {/* FAQ structured data for rich results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScriptValue(faqJsonLd) }}
      />
    </div>
  );
}
