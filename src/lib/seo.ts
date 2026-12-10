import type { Metadata } from "next";
import type { Product } from "@/types/api/product.types";
import {
  BUSINESS_ADDRESS_LOCALITY,
  FACEBOOK_URL as SITE_FACEBOOK_URL,
  INSTAGRAM_URL as SITE_INSTAGRAM_URL,
  SUPPORT_EMAIL,
  SUPPORT_PHONE_DISPLAY,
  SUPPORT_PHONE_TEL,
} from "@/lib/site-info";

export const SITE_NAME = "Zinnia";
export const LEGAL_NAME = "Zinnia Bangladesh";
export const SITE_URL = "https://zinniabd.com";
export const SITE_LOCALE = "en_BD";
export const SITE_LANGUAGE = "en-BD";
export const TWITTER_HANDLE = "@zinniabd";
export const FACEBOOK_URL = SITE_FACEBOOK_URL;
export const INSTAGRAM_URL = SITE_INSTAGRAM_URL;

export const DEFAULT_TITLE = "Zinnia Traditional Bangladeshi Fashion & Clothing";
export const DEFAULT_DESCRIPTION =
  "Shop Zinnia Bangladesh for sarees, salwar kameez, kurtis, menswear, kidswear & accessories. Cash on delivery, fast nationwide shipping & easy returns.";
export const DEFAULT_OG_IMAGE = "/images/og-image.png";

export const DEFAULT_KEYWORDS = [
  "Zinnia Bangladesh",
  "zinniabd",
  "Bangladeshi fashion",
  "online clothing store Bangladesh",
  "saree online Bangladesh",
  "salwar kameez Bangladesh",
  "kurti Bangladesh",
  "menswear Bangladesh",
  "kids clothing Bangladesh",
  "fashion accessories Bangladesh",
  "cash on delivery clothing Bangladesh",
  "Dhaka fashion store",
  "buy clothes online BD",
];

export const HOMEPAGE_FAQS: Array<{ question: string; answer: string }> = [
  {
    question: "Does Zinnia deliver across Bangladesh?",
    answer:
      "Yes. Zinnia ships to all 64 districts of Bangladesh, including Dhaka, Chittagong, Sylhet, Khulna, Rajshahi, and Rangpur. Delivery times vary by location and are shown at checkout.",
  },
  {
    question: "Is cash on delivery available on Zinnia?",
    answer:
      "Cash on delivery (COD) is currently available for eligible orders. Additional online payment methods will be shown at checkout only after they become available.",
  },
  {
    question: "What is Zinnia's return and exchange policy?",
    answer:
      "Zinnia accepts returns and exchanges within the return window shown on your order, provided items are unworn with original tags. See the Returns page for full details.",
  },
  {
    question: "How can I contact Zinnia customer support?",
    answer:
      `You can reach Zinnia Bangladesh support by email at ${SUPPORT_EMAIL}, by phone at ${SUPPORT_PHONE_DISPLAY}, or via the Contact page.`,
  },
  {
    question: "Does Zinnia sell traditional Bangladeshi clothing like sarees and salwar kameez?",
    answer:
      "Yes. Zinnia curates authentic Bangladeshi fashion including sarees, salwar kameez, kurtis, three-pieces, panjabi, and modern everyday wear for men, women, and kids.",
  },
];

export const privateRobots: Metadata["robots"] = {
  index: false,
  follow: false,
  googleBot: {
    index: false,
    follow: false,
  },
};

export function absoluteUrl(pathOrUrl: string): string {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }

  const path = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${path}`;
}

export function stripHtml(value = ""): string {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function truncateSeoText(value: string, maxLength = 155): string {
  const text = stripHtml(value);

  if (text.length <= maxLength) return text;

  const trimmed = text.slice(0, maxLength - 1);
  const lastSpace = trimmed.lastIndexOf(" ");
  const safeText = lastSpace > 80 ? trimmed.slice(0, lastSpace) : trimmed;

  return `${safeText.trim()}...`;
}

export function stripSiteSuffix(title: string): string {
  const cleaned = title
    .replace(/\s*[|\u2013\u2014-]\s*Zinnia(?:\s+Bangladesh)?\s*$/i, "")
    .replace(/\s+/g, " ")
    .trim();

  return cleaned || title.trim();
}

export function titleWithSiteName(title: string): string {
  const cleanTitle = stripSiteSuffix(title);

  if (
    cleanTitle.toLowerCase() === SITE_NAME.toLowerCase() ||
    cleanTitle.toLowerCase().startsWith(`${SITE_NAME.toLowerCase()} `) ||
    cleanTitle.toLowerCase().startsWith(`${SITE_NAME.toLowerCase()} |`)
  ) {
    return cleanTitle;
  }

  return `${cleanTitle} | ${SITE_NAME}`;
}

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
  noIndex?: boolean;
  follow?: boolean;
}

export function createPageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  keywords,
  noIndex = false,
  follow = true,
}: PageMetadataInput): Metadata {
  const cleanTitle = stripSiteSuffix(title);
  const cleanDescription = truncateSeoText(description);
  const fullTitle = titleWithSiteName(cleanTitle);
  const imageUrl = absoluteUrl(image);
  const canonicalUrl = path.startsWith("http") ? path : path;

  return {
    title: cleanTitle,
    description: cleanDescription,
    keywords,
    robots: noIndex
      ? {
          index: false,
          follow,
          googleBot: {
            index: false,
            follow,
            "max-image-preview": "none",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        }
      : {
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
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: SITE_LOCALE,
      siteName: SITE_NAME,
      url: canonicalUrl,
      title: fullTitle,
      description: cleanDescription,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
      title: fullTitle,
      description: cleanDescription,
      images: [imageUrl],
    },
  };
}

export function jsonLdScriptValue(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function getProductSeoDescription(product: Product): string {
  return truncateSeoText(product.meta_description || product.description || DEFAULT_DESCRIPTION);
}

export function getProductSeoTitle(product: Product): string {
  return stripSiteSuffix(product.meta_title || product.name);
}

function getActiveVariantPrices(product: Product): number[] {
  return (
    product.variants
      ?.filter((variant) => variant.is_active && Number.isFinite(variant.price) && variant.price > 0)
      .map((variant) => variant.price) || []
  );
}

export function getProductPrices(product: Product): number[] {
  const prices = Number.isFinite(product.price) && (product.price || 0) > 0 ? [product.price as number] : [];

  return [...prices, ...getActiveVariantPrices(product)];
}

export function getProductStock(product: Product): number {
  const variantStock =
    product.variants
      ?.filter((variant) => variant.is_active)
      .reduce((total, variant) => total + Math.max(variant.stock_quantity || 0, 0), 0) || 0;

  return variantStock || Math.max(product.stock_quantity || 0, 0);
}

export function getProductOfferJsonLd(product: Product, url: string) {
  const prices = getProductPrices(product);

  if (prices.length === 0) return undefined;

  const lowPrice = Math.min(...prices);
  const highPrice = Math.max(...prices);
  const availability =
    getProductStock(product) > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock";

  if (lowPrice === highPrice) {
    return {
      "@type": "Offer",
      price: lowPrice,
      priceCurrency: "BDT",
      availability,
      url,
      seller: {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
      },
    };
  }

  return {
    "@type": "AggregateOffer",
    lowPrice,
    highPrice,
    offerCount: prices.length,
    priceCurrency: "BDT",
    availability,
    url,
    seller: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export function buildFaqJsonLd(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildItemListJsonLd(
  items: Array<{ name: string; url: string; image?: string; position: number }>,
  listName: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: listName,
    itemListElement: items.map((item) => ({
      "@type": "ListItem",
      position: item.position,
      name: item.name,
      url: item.url,
      image: item.image,
    })),
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        legalName: LEGAL_NAME,
        url: SITE_URL,
        logo: absoluteUrl("/images/zinnia-logo.png"),
        description: DEFAULT_DESCRIPTION,
        sameAs: [FACEBOOK_URL, INSTAGRAM_URL].filter(Boolean),
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: SUPPORT_EMAIL,
            telephone: SUPPORT_PHONE_TEL,
            areaServed: "BD",
            availableLanguage: ["English", "Bangla"],
          },
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: BUSINESS_ADDRESS_LOCALITY,
          addressCountry: "BD",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: SITE_LANGUAGE,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/shop?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}
