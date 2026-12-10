import Link from "next/link";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { getCategoryUrl, getShopUrl } from "@/lib/urls";

export const metadata: Metadata = createPageMetadata({
  title: "Zinnia Blog — Style Guides & Fashion Stories",
  description:
    "Read the Zinnia Bangladesh blog for style guides, fashion stories, and shopping tips on sarees, salwar kameez, kurtis, menswear and kidswear.",
  path: "/blog",
  noIndex: true,
  follow: true,
});

const plannedCategories = [
  { title: "Saree styling", href: getCategoryUrl(["women", "women-clothing", "sarees"]) },
  { title: "Salwar kameez trends", href: getCategoryUrl(["women", "women-clothing"]) },
  { title: "Kurti outfit ideas", href: getCategoryUrl(["women", "women-clothing", "tops"]) },
  { title: "Men's panjabi guide", href: getCategoryUrl(["men", "topwear"]) },
  { title: "Kidswear essentials", href: getCategoryUrl(["kids"]) },
];

export default function BlogPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-primary">Home</Link>
          </li>
          <li aria-hidden>/</li>
          <li className="font-medium text-foreground">Blog</li>
        </ol>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
        Zinnia Blog
      </h1>
      <p className="mt-3 text-lg text-muted-foreground">
        Style notes, collection stories, and shopping guides for traditional and modern Bangladeshi fashion
        are launching soon.
      </p>

      <section className="mt-8 space-y-4 text-base leading-relaxed text-muted-foreground">
        <p>
          We&apos;re preparing in-depth articles on Bangladeshi fashion — from how to drape a saree for a
          wedding to picking the right fabric for Dhaka&apos;s climate. Subscribe by following our shop
          updates, and you&apos;ll see new posts first.
        </p>
        <p>
          In the meantime, jump into our latest collections below:
        </p>
      </section>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {plannedCategories.map((category) => (
          <Link
            key={category.title}
            href={category.href}
            className="rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
          >
            {category.title}
          </Link>
        ))}
        <Link
          href={getShopUrl()}
          className="rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground hover:border-primary hover:text-primary transition-colors sm:col-span-3"
        >
          Browse all collections
        </Link>
      </div>
    </main>
  );
}
