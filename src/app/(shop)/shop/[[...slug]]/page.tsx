import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCategories } from '@/actions/categories/get-categories';
import { getProductsByCategories } from '@/actions/products/get-product-by-category';
import { getAllProducts } from '@/actions/products/get-all-products';
import { getProductByPath, getProductBySlug } from '@/actions/products/get-product-by-slug';
import { CategoryProductListing } from '@/components/category/CategoryProductListing';
import { ProductDetailsClient } from '@/components/product/ProductDetailsClient';
import { getCategoryUrl, getProductUrl, getShopUrl } from '@/lib/urls';
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  buildItemListJsonLd,
  createPageMetadata,
  getProductOfferJsonLd,
  getProductSeoDescription,
  getProductSeoTitle,
  jsonLdScriptValue,
} from '@/lib/seo';
import type { Category } from '@/types/api/category.types';
import type { Product } from '@/types/api/product.types';

interface ShopCatchAllPageProps {
  params: Promise<{
    slug?: string[];
  }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}

type BreadcrumbItem = {
  name: string;
  href?: string;
};

type CategoryFilters = {
  searchTerm: string;
  sort: string;
  availability: string;
  minPrice?: number;
  maxPrice?: number;
  page: number;
  limit: number;
};

function titleFromSlug(slug: string): string {
  return slug
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function findCategoryByPath(categories: Category[], categoryPath: string[]): Category | null {
  let currentCategories = categories;
  let currentCategory: Category | null = null;

  for (const slug of categoryPath) {
    currentCategory = currentCategories.find((category) => category.slug === slug) || null;

    if (!currentCategory) {
      return null;
    }

    currentCategories = currentCategory.children || [];
  }

  return currentCategory;
}

function getProductImage(product: Product): string | undefined {
  return product.meta_image || product.images?.[0];
}

function getProductImages(product: Product): string[] {
  return ([product.meta_image, ...(product.images || [])].filter(Boolean) as string[]).map(absoluteUrl);
}

function productMatchesPath(product: Product, categoryPath: string[]): boolean {
  const productCategoryPath = product.category_path?.map((category) => category.slug) || [];

  return (
    productCategoryPath.length === categoryPath.length &&
    productCategoryPath.every((slug, index) => slug === categoryPath[index])
  );
}

function flattenCategories(categories: Category[]): Category[] {
  return categories.flatMap((category) => [
    category,
    ...flattenCategories(category.children?.filter((child) => child.is_active) || []),
  ]);
}

function getCategoryFilters(searchParams: Record<string, string | string[] | undefined> = {}): CategoryFilters {
  const getValue = (key: string) => {
    const value = searchParams[key];
    return Array.isArray(value) ? value[0] : value;
  };
  const toPositiveNumber = (value: string | undefined) => {
    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
  };

  return {
    searchTerm: getValue('q') || '',
    sort: getValue('sort') || 'featured',
    availability: getValue('availability') || 'all',
    minPrice: toPositiveNumber(getValue('minPrice')),
    maxPrice: toPositiveNumber(getValue('maxPrice')),
    page: toPositiveNumber(getValue('page')) || 1,
    limit: toPositiveNumber(getValue('limit')) || 12,
  };
}

async function getCategoriesOrNotFound(): Promise<Category[]> {
  const categoriesResult = await getCategories();

  if (!categoriesResult.success) {
    notFound();
  }

  return categoriesResult.data;
}

function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.href ? `${SITE_URL}${item.href}` : undefined,
    })),
  };
}

function buildProductJsonLd(product: Product) {
  const productUrl = `${SITE_URL}${getProductUrl(product)}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: getProductSeoDescription(product),
    image: getProductImages(product),
    sku: product.sku,
    brand: {
      '@type': 'Brand',
      name: SITE_NAME,
    },
    offers: getProductOfferJsonLd(product, productUrl),
    aggregateRating:
      product.review_count > 0
        ? {
            '@type': 'AggregateRating',
            ratingValue: product.rating_avg,
            reviewCount: product.review_count,
          }
        : undefined,
  };
}

function buildCollectionPageJsonLd(name: string, description: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url: `${SITE_URL}${path}`,
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

function buildProductItemListJsonLd(products: Product[], listName: string) {
  return buildItemListJsonLd(
    products.slice(0, 24).map((product, index) => ({
      name: product.name,
      url: `${SITE_URL}${getProductUrl(product)}`,
      image: getProductImage(product) ? absoluteUrl(getProductImage(product) as string) : undefined,
      position: index + 1,
    })),
    listName,
  );
}

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLdScriptValue(data) }}
    />
  );
}

function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav className="mb-6 text-sm" aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => (
          <li key={`${item.name}-${index}`} className="flex items-center gap-2">
            {index > 0 && <span className="text-muted-foreground">/</span>}
            {item.href ? (
              <Link href={item.href} className="text-muted-foreground hover:text-primary">
                {item.name}
              </Link>
            ) : (
              <span className="font-medium text-foreground">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

async function renderShopHomePage(filters: CategoryFilters) {
  const [categoriesResult, productsResult] = await Promise.all([
    getCategories(),
    getAllProducts(filters),
  ]);
  const categories = categoriesResult.success ? categoriesResult.data : [];
  const products = productsResult.success ? productsResult.data : [];
  const productMeta = productsResult.success ? productsResult.meta : undefined;
  const topLevelCategories = categories.filter((category) => category.is_active);
  const breadcrumbItems: BreadcrumbItem[] = [
    { name: 'Home', href: '/' },
    { name: 'Shop' },
  ];

  const allCategory: Category = {
    _id: 'all',
    name: 'All Products',
    slug: 'all',
    children: topLevelCategories,
    is_active: true,
  } as Category;

  return (
    <ShopPageShell breadcrumbItems={breadcrumbItems} fullBleed hideBreadcrumb>
      <JsonLd
        data={buildCollectionPageJsonLd(
          'Shop Zinnia Bangladesh',
          'Browse traditional and modern Bangladeshi fashion, including sarees, salwar kameez, kurtis, menswear, kidswear, and accessories.',
          getShopUrl(),
        )}
      />
      {products.length > 0 && <JsonLd data={buildProductItemListJsonLd(products, 'Zinnia Bangladesh products')} />}
      <CategoryProductListing
        products={products}
        category={allCategory}
        categoryPath={[]}
        subcategories={topLevelCategories}
        breadcrumbItems={breadcrumbItems}
        filters={filters}
        pagination={productMeta}
      />
    </ShopPageShell>
  );
}

async function renderCategoryPage(categoryPath: string[], filters: CategoryFilters) {
  const categories = await getCategoriesOrNotFound();
  const currentCategory = findCategoryByPath(categories, categoryPath);

  if (!currentCategory) {
    notFound();
  }

  return renderResolvedCategoryPage(categoryPath, currentCategory, filters);
}

async function renderResolvedCategoryPage(
  categoryPath: string[],
  currentCategory: Category,
  filters: CategoryFilters
) {
  const subcategories = currentCategory.children?.filter((category) => category.is_active) || [];
  const categoriesToLoad = [currentCategory, ...flattenCategories(subcategories)];
  const productResult = await getProductsByCategories({
    categoryIds: categoriesToLoad.map((category) => category._id),
    ...filters,
  });
  const products = productResult.success ? productResult.data : [];
  const productMeta = productResult.success ? productResult.meta : undefined;
  const breadcrumbItems = getCategoryBreadcrumbItems(categoryPath, currentCategory.name);

  return (
    <ShopPageShell breadcrumbItems={breadcrumbItems} fullBleed hideBreadcrumb>
      <JsonLd
        data={buildCollectionPageJsonLd(
          `${currentCategory.name} Collection`,
          `Shop ${currentCategory.name} at ${SITE_NAME} Bangladesh with quality checked products, clear pricing, cash on delivery, and nationwide delivery.`,
          getCategoryUrl(categoryPath),
        )}
      />
      {products.length > 0 && (
        <JsonLd data={buildProductItemListJsonLd(products, `${currentCategory.name} products at ${SITE_NAME}`)} />
      )}
      <CategoryProductListing
        products={products}
        category={currentCategory}
        categoryPath={categoryPath}
        subcategories={subcategories}
        breadcrumbItems={breadcrumbItems}
        filters={filters}
        pagination={productMeta}
      />
    </ShopPageShell>
  );
}

async function renderCategoryOrProductPage(slug: string[], filters: CategoryFilters) {
  const [mainCategorySlug, secondSlug] = slug;
  const productResult = await getProductBySlug(secondSlug);

  if (
    productResult.success &&
    productResult.data &&
    productMatchesPath(productResult.data, [mainCategorySlug])
  ) {
    return renderProductDetailsPage(productResult.data);
  }

  return renderCategoryPage([mainCategorySlug, secondSlug], filters);
}

async function renderNestedCategoryOrProductPage(slug: string[], filters: CategoryFilters) {
  const categories = await getCategoriesOrNotFound();
  const currentCategory = findCategoryByPath(categories, slug);

  if (currentCategory) {
    return renderResolvedCategoryPage(slug, currentCategory, filters);
  }

  return renderProductDetailsPage(slug[slug.length - 1], slug.slice(0, -1));
}

async function renderProductDetailsPage(productOrSlug: Product | string, categoryPath?: string[]) {
  const product =
    typeof productOrSlug === 'string'
      ? await getValidatedProduct(productOrSlug, categoryPath || [])
      : productOrSlug;
  const productCategoryPath = product.category_path || [];
  const breadcrumbItems: BreadcrumbItem[] = [
    { name: 'Home', href: '/' },
    { name: 'Shop', href: getShopUrl() },
    ...productCategoryPath.map((category, index) => ({
      name: category.name,
      href: getCategoryUrl(productCategoryPath.slice(0, index + 1)),
    })),
    { name: product.name },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbItems)} />
      <JsonLd data={buildProductJsonLd(product)} />
      <ProductDetailsClient product={product} />
    </>
  );
}

async function getValidatedProduct(productSlug: string, categoryPath: string[]): Promise<Product> {
  const result = await getProductByPath(productSlug, categoryPath);

  if (!result.success || !result.data) {
    notFound();
  }

  return result.data;
}

function getCategoryBreadcrumbItems(categoryPath: string[], currentCategoryName: string): BreadcrumbItem[] {
  return [
    { name: 'Home', href: '/' },
    { name: 'Shop', href: getShopUrl() },
    ...categoryPath.map((slug, index) => ({
      name: index === categoryPath.length - 1 ? currentCategoryName : titleFromSlug(slug),
      href: index === categoryPath.length - 1 ? undefined : getCategoryUrl(categoryPath.slice(0, index + 1)),
    })),
  ];
}

function ShopPageShell({
  breadcrumbItems,
  children,
  fullBleed = false,
  hideBreadcrumb = false,
}: {
  breadcrumbItems: BreadcrumbItem[];
  children: ReactNode;
  fullBleed?: boolean;
  hideBreadcrumb?: boolean;
}) {
  return (
    <div className="min-h-screen bg-background">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbItems)} />
      {!hideBreadcrumb && (
        <div className="container mx-auto px-4 py-6">
          <Breadcrumbs items={breadcrumbItems} />
        </div>
      )}
      {fullBleed ? children : <div className="container mx-auto px-4 pb-8">{children}</div>}
    </div>
  );
}

function hasNonCanonicalShopParams(searchParams: Record<string, string | string[] | undefined> = {}) {
  return ['q', 'sort', 'availability', 'minPrice', 'maxPrice', 'page', 'limit'].some((key) => {
    const value = searchParams[key];

    if (Array.isArray(value)) return value.some(Boolean);
    return Boolean(value);
  });
}

async function getCategoryMetadata(categoryPath: string[], noIndex = false): Promise<Metadata> {
  const categoriesResult = await getCategories();
  const category = categoriesResult.success
    ? findCategoryByPath(categoriesResult.data, categoryPath)
    : null;
  const title = category?.name || titleFromSlug(categoryPath[categoryPath.length - 1] || 'shop');
  const canonical = getCategoryUrl(categoryPath);

  return createPageMetadata({
    title,
    description: `Shop ${title} at ${SITE_NAME} Bangladesh with quality checked products, clear pricing, cash on delivery, and reliable delivery across Bangladesh.`,
    path: category ? canonical : getShopUrl(),
    image: category?.category_image || DEFAULT_OG_IMAGE,
    noIndex: noIndex || !category,
  });
}

function getProductMetadata(product: Product, noIndex = false): Metadata {
  const title = getProductSeoTitle(product);
  const description = getProductSeoDescription(product);
  const image = getProductImage(product);
  const canonical = getProductUrl(product);

  return createPageMetadata({
    title,
    description,
    path: canonical,
    image: image || DEFAULT_OG_IMAGE,
    keywords: product.meta_keywords,
    noIndex,
  });
}

export async function generateMetadata({ params, searchParams }: ShopCatchAllPageProps): Promise<Metadata> {
  const { slug = [] } = await params;
  const noIndex = hasNonCanonicalShopParams(await searchParams);

  if (slug.length === 0) {
    return createPageMetadata({
      title: 'Shop',
      description:
        'Shop Zinnia Bangladesh for sarees, salwar kameez, kurtis, menswear, kidswear, accessories, cash on delivery, and reliable delivery.',
      path: getShopUrl(),
      noIndex,
      follow: true,
    });
  }

  if (slug.length === 1) {
    const productResult = await getProductBySlug(slug[0]);

    if (productResult.success && productResult.data) {
      return getProductMetadata(productResult.data, noIndex);
    }

    return getCategoryMetadata(slug, noIndex);
  }

  if (slug.length === 2) {
    const [mainCategorySlug, secondSlug] = slug;
    const productResult = await getProductBySlug(secondSlug);

    if (
      productResult.success &&
      productResult.data &&
      productMatchesPath(productResult.data, [mainCategorySlug])
    ) {
      return getProductMetadata(productResult.data, noIndex);
    }

    return getCategoryMetadata(slug, noIndex);
  }

  const categoriesResult = await getCategories();
  const category = categoriesResult.success ? findCategoryByPath(categoriesResult.data, slug) : null;

  if (category) {
    return getCategoryMetadata(slug, noIndex);
  }

  const productSlug = slug[slug.length - 1];
  const categoryPath = slug.slice(0, -1);
  const productResult = await getProductByPath(productSlug, categoryPath);

  if (productResult.success && productResult.data) {
    return getProductMetadata(productResult.data, noIndex);
  }

  return createPageMetadata({
    title: 'Shop',
    description:
      'Shop Zinnia Bangladesh for sarees, salwar kameez, kurtis, menswear, kidswear, accessories, cash on delivery, and reliable delivery.',
    path: getShopUrl(),
    noIndex: true,
    follow: true,
  });
}

export default async function ShopCatchAllPage({ params, searchParams }: ShopCatchAllPageProps) {
  const { slug = [] } = await params;
  const filters = getCategoryFilters(await searchParams);

  if (slug.length === 0) {
    return renderShopHomePage(filters);
  }

  if (slug.length === 1) {
    const productResult = await getProductBySlug(slug[0]);

    if (productResult.success && productResult.data) {
      return renderProductDetailsPage(productResult.data);
    }

    return renderCategoryPage(slug, filters);
  }

  if (slug.length === 2) {
    return renderCategoryOrProductPage(slug, filters);
  }

  if (slug.length >= 3) {
    return renderNestedCategoryOrProductPage(slug, filters);
  }
}
