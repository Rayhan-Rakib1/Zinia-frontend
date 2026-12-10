import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getFeaturedCategories } from '@/actions/categories/get-featured-categories';
import { getCategoryUrl, getShopUrl } from '@/lib/urls';
import { getImageUrl } from '@/lib/utils';

export default async function FeaturedCategories() {
  const result = await getFeaturedCategories(false);

  if (!result.success || !result.data || result.data.length === 0) {
    return null;
  }

  const categories = result.data;

  return (
    <section
      aria-labelledby="featured-categories-heading"
      className="bg-background px-4 py-16 sm:px-6 lg:px-[120px] xl:px-[120px]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between text-center sm:text-left">
          <div className="space-y-3">
            <h2
              id="featured-categories-heading"
              className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              Shop by Category
            </h2>
            <p className="max-w-2xl text-base text-muted-foreground mx-auto sm:mx-0">
              Discover our main collections and find exactly what you&apos;re looking for.
            </p>
          </div>

          <Link
            href={getShopUrl()}
            className="group hidden sm:inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-background px-6 text-sm font-medium text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            Shop All Collections
            <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {categories.map((category) => {
            return (
              <Link
                key={category._id}
                href={getCategoryUrl([category])}
                className="group relative block overflow-hidden rounded-2xl bg-muted aspect-[4/5] sm:aspect-square md:aspect-[3/4]"
              >
                <Image
                  src={getImageUrl(category.category_image)}
                  alt={category.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                />

                {/* Gradient Overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-opacity duration-300 group-hover:opacity-90" />

                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-end p-4 sm:p-10 text-center">
                  <h3 className="mb-3 sm:mb-6 text-lg sm:text-3xl font-bold tracking-wider text-white drop-shadow-sm uppercase">
                    {category.name}
                  </h3>

                  {/* Shop button that reveals on hover (subtle interaction) */}
                  <div className="translate-y-4 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="inline-flex h-10 items-center justify-center rounded-full bg-white px-8 text-sm font-semibold text-black transition-transform hover:scale-105 active:scale-95 shadow-md">
                      Explore
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center sm:hidden">
          <Link
            href={getShopUrl()}
            className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-background px-8 text-sm font-medium text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            Shop All
            <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
