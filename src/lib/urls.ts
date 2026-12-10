import type { Category } from '@/types/api/category.types';
import type { ProductCategory } from '@/types/api/product.types';

const SHOP_PREFIX = '/shop';

type CategoryPathInput = Array<Pick<Category | ProductCategory, 'slug'> | string>;
type ProductUrlInput = {
  slug: string;
  category?: Pick<ProductCategory, 'slug'>;
  category_path?: Array<Pick<ProductCategory, 'slug'>>;
};

function slugFromPathItem(item: Pick<Category | ProductCategory, 'slug'> | string): string {
  return typeof item === 'string' ? item : item.slug;
}

export function getCategoryUrl(categoryPath: CategoryPathInput): string {
  const slugs = categoryPath.map(slugFromPathItem).filter(Boolean);

  return slugs.length > 0 ? `${SHOP_PREFIX}/${slugs.join('/')}` : SHOP_PREFIX;
}

export function getProductUrl(product: ProductUrlInput): string {
  const categoryPath = product.category_path?.length
    ? product.category_path.map((category) => category.slug)
    : product.category?.slug
      ? [product.category.slug]
      : [];

  return `${SHOP_PREFIX}/${[...categoryPath, product.slug].filter(Boolean).join('/')}`;
}

export function getShopUrl(): string {
  return SHOP_PREFIX;
}
