'use server';

import { axiosInstance, type ApiResponse } from '@/lib/api/axios';
import { apiAction } from '@/lib/api/handler';
import type { Product } from '@/types/api/product.types';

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

export interface GetAllProductsSuccess {
  success: true;
  data: Product[];
  meta?: ProductPaginationMeta;
}

export interface GetAllProductsError {
  success: false;
  error: string;
}

export type GetAllProductsResult = GetAllProductsSuccess | GetAllProductsError;

export interface GetAllProductsInput {
  searchTerm?: string;
  sort?: string;
  availability?: string;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  limit?: number;
}

export async function getAllProducts({
  searchTerm,
  sort = 'featured',
  availability = 'all',
  minPrice,
  maxPrice,
  page = 1,
  limit = 12,
}: GetAllProductsInput = {}): Promise<GetAllProductsResult> {
  return apiAction(async () => {
    const response = await axiosInstance.get<ApiResponse<Product[]> & { meta?: ProductPaginationMeta }>('/product', {
      params: {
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

    const payload = response.data;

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
