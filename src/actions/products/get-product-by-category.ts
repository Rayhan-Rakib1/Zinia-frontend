'use server';

import { axiosInstance } from '@/lib/api/axios';
import { apiAction } from '@/lib/api/handler';
import type { ApiResponse } from '@/lib/api/axios';
import type { Category } from '@/types/api/category.types';
import type { Product } from '@/types/api/product.types';

export interface GetProductByCategorySuccess {
  success: true;
  data: Product[];
  meta?: ProductPaginationMeta;
}

export interface GetProductByCategoryError {
  success: false;
  error: string;
}

export type GetProductByCategoryResult = GetProductByCategorySuccess | GetProductByCategoryError;

export interface ProductPaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPage: number;
  priceRange?: {
    min: number;
    max: number;
  };
}

export interface GetProductsByCategoriesInput {
  categoryIds: string[];
  searchTerm?: string;
  sort?: string;
  availability?: string;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  limit?: number;
}

interface ProductListResponse {
  data: Product[];
  meta?: ProductPaginationMeta;
}

function findCategoryBySlug(categories: Category[], slug: string): Category | null {
  for (const category of categories) {
    if (category.slug === slug) {
      return category;
    }

    const childMatch = findCategoryBySlug(category.children || [], slug);
    if (childMatch) {
      return childMatch;
    }
  }

  return null;
}

export async function getProductByCategory(categorySlug: string): Promise<GetProductByCategoryResult> {
  return apiAction(async () => {
    const categoriesResponse = await axiosInstance.get<ApiResponse<Category[]>>('/category');
    const categories = categoriesResponse.data.data || [];
    const category = findCategoryBySlug(categories, categorySlug);

    if (!category) {
      return [];
    }

    const response = await axiosInstance.get<ApiResponse<Product[]>>('/product', {
      params: { category: category._id, status: 'ACTIVE' },
    });

    return response.data.data || [];
  });
}

export async function getProductsByCategories({
  categoryIds,
  searchTerm,
  sort = 'featured',
  availability = 'all',
  minPrice,
  maxPrice,
  page = 1,
  limit = 12,
}: GetProductsByCategoriesInput): Promise<GetProductByCategoryResult> {
  return apiAction(async () => {
    if (categoryIds.length === 0) {
      return {
        data: [],
        meta: { page, limit, total: 0, totalPage: 1 },
      };
    }

    const response = await axiosInstance.get<ApiResponse<Product[]>>('/product', {
      params: {
        category: categoryIds.join(','),
        status: 'ACTIVE',
        searchTerm: searchTerm || undefined,
        sort,
        availability: availability === 'all' ? undefined : availability,
        minPrice,
        maxPrice,
        page,
        limit,
      },
    });

    const payload = response.data as ApiResponse<Product[]> & { meta?: ProductPaginationMeta };

    return {
      data: payload.data || [],
      meta: payload.meta,
    };
  }).then((result) => {
    if (!result.success) return result;

    return {
      success: true,
      data: result.data.data,
      meta: result.data.meta,
    };
  });
}
