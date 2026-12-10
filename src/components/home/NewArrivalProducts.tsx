import { getNewArrivalProducts } from '@/actions/products/get-new-arrival-products';
import ProductCard, { ProductCardSkeleton } from './ProductCard';
import type { Product } from '@/types';

export default async function NewArrivalProducts() {
  const result = await getNewArrivalProducts(8);

  if (!result.success || !result.data || result.data.length === 0) {
    return null;
  }

  const products = result.data;

  return (
    <section
      aria-labelledby="new-arrival-heading"
      className="bg-background px-4 py-16 sm:px-6 lg:px-[120px] xl:px-[120px]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Freshly Curated
            </p>
            <h2
              id="new-arrival-heading"
              className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              New Arrival
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Fresh styles just added to Zinnia
            </p>
          </div>
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-primary/70">
            Just In
          </span>
        </div>

        <div className="grid grid-cols-2 gap-x-2 gap-y-4 sm:gap-5 lg:grid-cols-4">
          {products.map((product: Product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function NewArrivalProductsSkeleton() {
  return (
    <section
      aria-labelledby="new-arrival-loading-heading"
      className="bg-background px-4 py-16 sm:px-6 lg:px-[120px] xl:px-[120px]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 border-b border-border pb-6">
          <div className="mb-2 h-3 w-32 animate-pulse rounded-full bg-muted" />
          <div
            id="new-arrival-loading-heading"
            className="h-10 w-48 animate-pulse rounded-full bg-muted"
          />
          <div className="mt-3 h-4 w-64 animate-pulse rounded-full bg-muted" />
        </div>
        <div className="grid grid-cols-2 gap-x-2 gap-y-4 sm:gap-5 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
