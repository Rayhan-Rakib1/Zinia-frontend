'use server';

import { axiosInstance, type ApiResponse } from '@/lib/api/axios';
import { apiAction } from '@/lib/api/handler';
import type { Product } from '@/types/api/product.types';

export interface GetProductBySlugSuccess {
  success: true;
  data: Product;
}

export interface GetProductBySlugError {
  success: false;
  error: string;
}

export type GetProductBySlugResult = GetProductBySlugSuccess | GetProductBySlugError;

export async function getProductBySlug(slug: string): Promise<GetProductBySlugResult> {
  return apiAction(async () => {
    const response = await axiosInstance.get<ApiResponse<Product>>(`/product/slug/${slug}`);

    return response.data.data;
  });
}

export async function getProductByPath(
  productSlug: string,
  categoryPath: string[]
): Promise<GetProductBySlugResult> {
  const result = await getProductBySlug(productSlug);

  if (!result.success) {
    return result;
  }

  const productCategoryPath = result.data.category_path?.map((category) => category.slug) || [];
  const hasMatchingPath =
    productCategoryPath.length === categoryPath.length &&
    productCategoryPath.every((slug, index) => slug === categoryPath[index]);

  if (!hasMatchingPath) {
    return {
      success: false,
      error: 'Product was not found at this category path.',
    };
  }

  return result;
}
