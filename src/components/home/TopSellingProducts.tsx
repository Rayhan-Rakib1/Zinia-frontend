import { getFeaturedProducts } from '@/actions/products/get-featured-products';
import ProductCard from './ProductCard';
import type { Product } from '@/types';

export default async function TopSellingProducts() {
  const result = await getFeaturedProducts(4);
  // Handle error state
  if (!result.success || !result.data || result.data.length === 0) {
    return null;
  }

  const products = result.data;

  return (
    <section
      aria-labelledby="top-selling-heading"
      className="border-y border-border bg-white px-4 py-16 sm:px-6 lg:px-[120px] xl:px-[120px]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-10 flex flex-col items-center text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Featured Collection
          </p>
          <h2
            id="top-selling-heading"
            className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Top Selling Products
          </h2>
          <div className="mt-4 h-px w-16 bg-primary/50" />
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 gap-x-2 gap-y-4 sm:gap-5 lg:grid-cols-4">
          {products.map((product: Product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
