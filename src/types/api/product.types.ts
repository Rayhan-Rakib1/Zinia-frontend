export interface ProductCategory {
  _id: string;
  name: string;
  slug: string;
}

export interface VariantOption {
  _id: string;
  name: string;
  value: string;
}

export interface ProductSpecification {
  key: string;
  value: string;
}

export interface ProductVariant {
  _id: string;
  product: string;
  sku: string;
  cost_price?: number;
  compare_at_price?: number;
  price: number;
  stock_quantity: number;
  variant: VariantOption[];
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  type: 'SIMPLE' | 'VARIABLE';
  status: 'DRAFT' | 'ACTIVE' | 'OUT_OF_STOCK' | 'DISCONTINUED';
  category: ProductCategory;
  category_path?: ProductCategory[];
  specification?: ProductSpecification[];
  meta_title?: string;
  meta_description?: string;
  meta_keywords: string[];
  meta_image?: string;
  images: string[];
  cost_price?: number;
  compare_at_price?: number;
  price?: number;
  sku?: string;
  stock_quantity?: number;
  low_stock_threshold: number;
  rating_avg: number;
  review_count: number;
  is_featured: boolean;
  is_new_arrival?: boolean;
  new_arrival_start?: string | null;
  new_arrival_end?: string | null;
  new_arrival_sort_order?: number;
  arrival_date?: string | null;
  created_at: string;
  updated_at: string;
  variants?: ProductVariant[];
}

export interface GetFeaturedProductsInput {
  limit?: number;
}

export interface GetFeaturedProductsSuccess {
  success: true;
  data: Product[];
}

export interface GetFeaturedProductsError {
  success: false;
  error: string;
}

export type GetFeaturedProductsResult = GetFeaturedProductsSuccess | GetFeaturedProductsError;

export type GetNewArrivalProductsResult = GetFeaturedProductsResult;
