import Link from "next/link";
import type { Metadata } from "next";
import { Home, ShoppingBag, Sparkles, Flame, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/Container";
import { getCategoryUrl, getShopUrl } from "@/lib/urls";
import { jsonLdScriptValue, SITE_URL } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  title: "Page Not Found | Zinnia Bangladesh",
  description:
    "The page you are looking for does not exist. Browse Zinnia Bangladesh's latest sarees, salwar kameez, kurtis, menswear and kidswear collections.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

const notFoundJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: `${SITE_URL}/404`,
  name: "Page Not Found — Zinnia Bangladesh",
  description: "The page you are looking for does not exist on Zinnia Bangladesh.",
};

const quickLinks = [
  {
    href: getCategoryUrl(["women"]),
    label: "Women's Collection",
    icon: Sparkles,
  },
  {
    href: getCategoryUrl(["men"]),
    label: "Men's Collection",
    icon: Flame,
  },
  {
    href: getCategoryUrl(["kids"]),
    label: "Kidswear",
    icon: Tag,
  },
  {
    href: getShopUrl(),
    label: "All Collections",
    icon: ShoppingBag,
  },
];

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScriptValue(notFoundJsonLd) }}
      />

      <main className="flex-1 flex items-center justify-center py-20">
        <Container>
          <div className="w-full max-w-4xl mx-auto">

            <div className="grid lg:grid-cols-2 gap-12 items-center">

              <div className="space-y-8 animate-fade-in-up">

                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <span className="h-px flex-1 bg-primary/30" />
                    <span className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                      Page Not Found
                    </span>
                    <span className="h-px flex-1 bg-primary/30" />
                  </div>

                  <h1 className="text-[clamp(4rem,12vw,8rem)] font-bold leading-none tracking-tight text-primary/20">
                    404
                  </h1>
                </div>

                <div className="space-y-4">
                  <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    We couldn&apos;t find that page
                  </h2>
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    The page may have been moved, deleted, or there might be a typo in the URL.
                    Do not worry — here are a few ways to get back into our collections.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/" className="flex-1">
                    <Button
                      variant="default"
                      size="lg"
                      className="w-full gap-2"
                    >
                      <Home className="h-4 w-4" />
                      Back to Home
                    </Button>
                  </Link>
                  <Link href={getShopUrl()} className="flex-1">
                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full gap-2"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      Browse All
                    </Button>
                  </Link>
                </div>

                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    Need help? <Link href="/contact" className="text-primary hover:underline font-medium">Contact our support team</Link>
                  </p>
                </div>
              </div>

              <div className="relative hidden lg:block">
                <div className="absolute inset-0 grid grid-cols-3 gap-4 opacity-10">
                  {[...Array(9)].map((_, i) => (
                    <div
                      key={i}
                      className="border border-primary rounded-lg"
                      style={{
                        animationDelay: `${i * 100}ms`,
                      }}
                    />
                  ))}
                </div>

                <div className="relative bg-card border border-border rounded-2xl p-8 shadow-lg animate-fade-in-up">
                  <div className="space-y-6">

                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-primary mb-4">
                        Quick Links
                      </h3>
                      <div className="space-y-3">
                        {quickLinks.map((link) => {
                          const Icon = link.icon;
                          return (
                            <Link
                              key={link.href + link.label}
                              href={link.href}
                              className="flex items-center gap-3 p-3 rounded-lg border border-border bg-background hover:border-primary hover:bg-secondary transition-all duration-200 group"
                            >
                              <Icon className="size-4 text-primary" aria-hidden="true" />
                              <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                                {link.label}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pt-6 border-t border-border">
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        <strong className="text-foreground">Pro tip:</strong> Use our search feature to find specific products, categories, or collections.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary/5 rounded-full blur-2xl animate-blob" />
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-accent/5 rounded-full blur-xl animate-blob animation-delay-3000" />
              </div>
            </div>

          </div>
        </Container>
      </main>

    </div>
  );
}
