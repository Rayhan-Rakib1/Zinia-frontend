'use client';

import { useCallback, useEffect, useState, useTransition } from 'react';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  ArrowUpDown,
  Check,
  ChevronDown,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProductCard, { ProductCardSkeleton } from '@/components/home/ProductCard';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  cn,
  formatCurrency,
} from '@/lib/utils';
import { getCategoryUrl } from '@/lib/urls';
import type { Category } from '@/types/api/category.types';
import type { Product } from '@/types/api/product.types';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest' | 'discount';
type AvailabilityOption = 'all' | 'in-stock' | 'out-of-stock';

interface CategoryProductListingProps {
  products: Product[];
  category: Category;
  categoryPath: string[];
  subcategories?: Category[];
  breadcrumbItems?: Array<{
    name: string;
    href?: string;
  }>;
  filters: {
    searchTerm: string;
    sort: string;
    availability: string;
    minPrice?: number;
    maxPrice?: number;
    page: number;
    limit: number;
  };
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
    priceRange?: {
      min: number;
      max: number;
    };
  };
}

type ProductPricing = {
  price: number;
  compareAtPrice?: number;
};

const sortLabels: Record<SortOption, string> = {
  featured: 'Recommended',
  'price-asc': 'Price: Low to High',
  'price-desc': 'Price: High to Low',
  newest: 'Newest First',
  discount: 'Best Discount',
};

function getProductPricing(product: Product): ProductPricing {
  if (product.type === 'VARIABLE' && product.variants?.length) {
    const activeVariants = product.variants.filter((variant) => variant.is_active);
    const lowestPriceVariant = activeVariants.reduce(
      (lowest, variant) => (variant.price < lowest.price ? variant : lowest),
      activeVariants[0]
    );

    if (lowestPriceVariant) {
      return {
        price: lowestPriceVariant.price,
        compareAtPrice: lowestPriceVariant.compare_at_price,
      };
    }
  }

  return {
    price: product.price || 0,
    compareAtPrice: product.compare_at_price,
  };
}

function isProductInStock(product: Product) {
  if (product.type === 'SIMPLE') {
    return (product.stock_quantity || 0) > 0;
  }

  return product.variants?.some((variant) => variant.is_active && variant.stock_quantity > 0) || false;
}

function getLowestPrice(products: Product[]) {
  const prices = products.map((product) => getProductPricing(product).price).filter((price) => price > 0);
  return prices.length ? Math.min(...prices) : 0;
}

function getHighestPrice(products: Product[]) {
  const prices = products.map((product) => getProductPricing(product).price).filter((price) => price > 0);
  return prices.length ? Math.max(...prices) : 0;
}

export function CategoryProductListing({
  products,
  category,
  categoryPath,
  subcategories = [],
  breadcrumbItems = [],
  filters,
  pagination,
}: CategoryProductListingProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [searchQuery, setSearchQuery] = useState(filters.searchTerm);
  const serverMinPrice = pagination?.priceRange?.min ?? getLowestPrice(products);
  const serverMaxPrice = pagination?.priceRange?.max ?? getHighestPrice(products);
  const [maxPrice, setMaxPrice] = useState(() => filters.maxPrice || serverMaxPrice);

  const minPrice = serverMinPrice;
  const highestPrice = serverMaxPrice;
  const inStockCount = products.filter(isProductInStock).length;
  const page = pagination?.page || filters.page;
  const totalPage = pagination?.totalPage || 1;
  const totalProducts = pagination?.total ?? products.length;
  const skeletonCount = Math.max(Math.min(filters.limit || 8, 8), 4);
  const selectedSortLabel = sortLabels[filters.sort as SortOption] || sortLabels.featured;
  const activeFilterCount =
    (filters.searchTerm ? 1 : 0) +
    (filters.availability !== 'all' ? 1 : 0) +
    (filters.minPrice ? 1 : 0) +
    (filters.maxPrice ? 1 : 0);

  const updateFilters = useCallback((nextValues: Record<string, string | number | undefined>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(nextValues).forEach(([key, value]) => {
      if (value === undefined || value === '' || value === 'all' || value === 'featured') {
        params.delete(key);
      } else {
        params.set(key, String(value));
      }
    });

    if (!('page' in nextValues)) {
      params.delete('page');
    }

    startTransition(() => {
      router.replace(params.toString() ? `${pathname}?${params.toString()}` : pathname, {
        scroll: false,
      });
    });
  }, [pathname, router, searchParams, startTransition]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (searchQuery !== filters.searchTerm) {
        updateFilters({ q: searchQuery.trim() || undefined });
      }
    }, 350);

    return () => clearTimeout(timeout);
  }, [filters.searchTerm, searchQuery, updateFilters]);

  function resetFilters() {
    setSearchQuery('');
    setMaxPrice(highestPrice);
    startTransition(() => {
      router.replace(pathname, { scroll: false });
    });
  }

  const filterPanel = (
    <FilterPanel
      products={products}
      subcategories={subcategories}
      categoryPath={categoryPath}
      availability={filters.availability as AvailabilityOption}
      maxPrice={maxPrice}
      minPrice={minPrice}
      highestPrice={highestPrice}
      inStockCount={inStockCount}
      onAvailabilityChange={(value) => updateFilters({ availability: value })}
      onMaxPriceChange={(value) => setMaxPrice(value)}
      onMaxPriceCommit={(value) => updateFilters({ maxPrice: value || undefined })}
      onReset={resetFilters}
    />
  );

  return (
    <div className="min-w-0 pb-14">
      <section className="border-b border-border bg-white">
        <div className="container mx-auto min-w-0 px-3 py-4 sm:px-4 lg:px-10 xl:px-12">
          <nav className="text-sm" aria-label="Breadcrumb">
            <ol className="flex min-w-0 flex-wrap items-center gap-2">
              {breadcrumbItems.map((item, index) => (
                <li key={`${item.name}-${index}`} className="flex min-w-0 items-center gap-2">
                  {index > 0 && <span className="shrink-0 text-muted-foreground">/</span>}
                  {item.href ? (
                    <Link href={item.href} className="truncate text-muted-foreground hover:text-primary">
                      {item.name}
                    </Link>
                  ) : (
                    <span className="truncate font-semibold text-foreground">{item.name}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      <section className="bg-[#f6f7f9]">
        <div className="container mx-auto min-w-0 px-3 py-5 sm:px-4 lg:px-10 xl:px-12 lg:py-8">
          <div className="grid gap-6 lg:grid-cols-[16rem_minmax(0,1fr)] xl:grid-cols-[18rem_minmax(0,1fr)]">
            <aside className="hidden lg:block">{filterPanel}</aside>

            <div className="min-w-0">
              <div className="mb-5 grid min-w-0 gap-3 rounded-lg border border-border bg-white p-3 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
                <div className="relative min-w-0">
                  <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder={category.slug === 'all' ? 'Search products' : `Search in ${category.name}`}
                    className="h-11 w-full rounded-md border border-border bg-secondary/50 pl-9 pr-3 text-sm outline-none transition focus:border-primary focus:bg-white focus:ring-3 focus:ring-primary/15"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
                  <Sheet>
                    <SheetTrigger
                      render={
                        <Button variant="outline" className="h-11 w-full lg:hidden">
                          <SlidersHorizontal className="size-4" />
                          Filters
                          {activeFilterCount > 0 && (
                            <span className="ml-1 rounded-full bg-primary px-1.5 text-xs text-primary-foreground">
                              {activeFilterCount}
                            </span>
                          )}
                        </Button>
                      }
                    />
                    <SheetContent side="left" className="w-[88vw] max-w-sm p-0">
                      <SheetHeader className="border-b border-border">
                        <SheetTitle>Filters</SheetTitle>
                      </SheetHeader>
                      <div className="overflow-y-auto p-4">{filterPanel}</div>
                    </SheetContent>
                  </Sheet>

                  <label className="flex h-11 min-w-0 items-center gap-2 text-sm text-muted-foreground">
                    <ArrowUpDown className="hidden size-4 sm:block" />
                    <Select
                      value={filters.sort}
                      onValueChange={(value) => updateFilters({ sort: value || undefined })}
                    >
                      <SelectTrigger className="w-full min-w-0 sm:w-44" aria-label="Sort products">
                        <SelectValue>{selectedSortLabel}</SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(sortLabels).map(([value, label]) => (
                          <SelectItem key={value} value={value}>
                            {label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </label>
                </div>
              </div>

              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-muted-foreground">
                  Showing <span className="font-semibold text-foreground">{products.length}</span>{' '}
                  of {totalProducts} products
                </p>
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80"
                  >
                    <X className="size-4" />
                    Clear filters
                  </button>
                )}
              </div>

              {isPending ? (
                <ProductSkeletonGrid count={skeletonCount} />
              ) : products.length > 0 ? (
                <div className="grid min-w-0 grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                  {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>
              ) : products.length === 0 && subcategories.length > 0 ? (
                <div className="rounded-lg border border-border bg-white p-5">
                  <div className="mb-5">
                    <p className="text-base font-semibold text-foreground">Choose a subcategory</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      This collection is organized by product type.
                    </p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {subcategories.map((subcategory) => (
                      <Link
                        key={subcategory._id}
                        href={getCategoryUrl([...categoryPath, subcategory.slug])}
                        className="group flex min-h-20 items-center justify-between rounded-lg border border-border bg-secondary/50 px-4 py-3 transition hover:border-primary hover:bg-white"
                      >
                        <span className="font-semibold text-foreground group-hover:text-primary">
                          {subcategory.name}
                        </span>
                        <ChevronDown className="-rotate-90 size-4 text-muted-foreground group-hover:text-primary" />
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="rounded-lg border border-dashed border-border bg-white py-16 text-center">
                  <p className="text-base font-semibold text-foreground">No products match these filters</p>
                  <p className="mt-2 text-sm text-muted-foreground">Adjust your filters or search terms.</p>
                  <Button variant="secondary" className="mt-5" onClick={resetFilters}>
                    Reset filters
                  </Button>
                </div>
              )}

              {totalPage > 1 && (
                <div className="mt-8 flex items-center justify-center gap-2">
                  <Button
                    variant="outline"
                    disabled={page <= 1 || isPending}
                    onClick={() => updateFilters({ page: page - 1 })}
                  >
                    Previous
                  </Button>
                  <span className="px-3 text-sm font-medium text-foreground">
                    Page {page} of {totalPage}
                  </span>
                  <Button
                    variant="outline"
                    disabled={page >= totalPage || isPending}
                    onClick={() => updateFilters({ page: page + 1 })}
                  >
                    Next
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ProductSkeletonGrid({ count }: { count: number }) {
  return (
    <div className="grid min-w-0 grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}

function FilterPanel({
  products,
  subcategories,
  categoryPath,
  availability,
  maxPrice,
  minPrice,
  highestPrice,
  inStockCount,
  onAvailabilityChange,
  onMaxPriceChange,
  onMaxPriceCommit,
  onReset,
}: {
  products: Product[];
  subcategories: Category[];
  categoryPath: string[];
  availability: AvailabilityOption;
  maxPrice: number;
  minPrice: number;
  highestPrice: number;
  inStockCount: number;
  onAvailabilityChange: (value: AvailabilityOption) => void;
  onMaxPriceChange: (value: number) => void;
  onMaxPriceCommit: (value: number) => void;
  onReset: () => void;
}) {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-border bg-white">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-foreground">Filters</h2>
          <button type="button" onClick={onReset} className="text-sm font-medium text-primary">
            Reset
          </button>
        </div>

        <FilterSection title="Price Range">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-foreground">{formatCurrency(minPrice)}</span>
              <span className="font-medium text-foreground">{formatCurrency(maxPrice || highestPrice)}</span>
            </div>
            <input
              type="range"
              min={minPrice || 0}
              max={highestPrice || 0}
              value={maxPrice || highestPrice || 0}
              onChange={(event) => onMaxPriceChange(Number(event.target.value))}
              onMouseUp={(event) => onMaxPriceCommit(Number(event.currentTarget.value))}
              onTouchEnd={(event) => onMaxPriceCommit(Number(event.currentTarget.value))}
              className="w-full accent-primary"
              disabled={highestPrice <= minPrice}
            />
            <p className="text-xs leading-5 text-muted-foreground">
              Filter products up to your selected budget.
            </p>
          </div>
        </FilterSection>

        {subcategories.length > 0 && (
          <FilterSection title="Sub Categories">
            <div className="space-y-2">
              {subcategories.map((subcategory) => (
                <Link
                  key={subcategory._id}
                  href={getCategoryUrl([...categoryPath, subcategory.slug])}
                  className="flex items-center justify-between rounded-md px-2 py-2 text-sm transition hover:bg-secondary"
                >
                  <span className="text-foreground">{subcategory.name}</span>
                  <ChevronDown className="-rotate-90 size-4 text-muted-foreground" />
                </Link>
              ))}
            </div>
          </FilterSection>
        )}

        <FilterSection title="Availability">
          <div className="space-y-2">
            <FilterChoice
              active={availability === 'all'}
              label="All"
              meta={`${products.length}`}
              onClick={() => onAvailabilityChange('all')}
            />
            <FilterChoice
              active={availability === 'in-stock'}
              label="In Stock"
              meta={`${inStockCount}`}
              onClick={() => onAvailabilityChange('in-stock')}
            />
            <FilterChoice
              active={availability === 'out-of-stock'}
              label="Out of Stock"
              meta={`${products.length - inStockCount}`}
              onClick={() => onAvailabilityChange('out-of-stock')}
            />
          </div>
        </FilterSection>
      </div>
    </div>
  );
}

function FilterSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-b border-border px-4 py-4 last:border-b-0">
      <h3 className="mb-3 text-sm font-semibold text-foreground">{title}</h3>
      {children}
    </section>
  );
}

function FilterChoice({
  active,
  label,
  meta,
  onClick,
}: {
  active: boolean;
  label: string;
  meta: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between rounded-md px-2 py-2 text-sm transition hover:bg-secondary"
    >
      <span className="flex items-center gap-2 text-foreground">
        <span
          className={cn(
            'flex size-5 items-center justify-center rounded border',
            active ? 'border-primary bg-primary text-primary-foreground' : 'border-input bg-white'
          )}
        >
          {active && <Check className="size-3.5" />}
        </span>
        {label}
      </span>
      <span className="text-xs text-muted-foreground">{meta}</span>
    </button>
  );
}
