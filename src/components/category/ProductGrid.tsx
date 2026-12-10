'use client';

import { Product } from '@/types';
import ProductCard from '@/components/home/ProductCard';

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid min-w-0 grid-cols-2 gap-x-2 gap-y-4 sm:gap-5 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
