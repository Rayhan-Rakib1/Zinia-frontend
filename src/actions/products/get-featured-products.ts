'use server';

import { axiosInstance, type ApiResponse } from '@/lib/api/axios';
import { apiAction } from '@/lib/api/handler';
import type { Product, GetFeaturedProductsResult } from '@/types/api/product.types';

export async function getFeaturedProducts(
  limit: number = 4
): Promise<GetFeaturedProductsResult> {
  return apiAction(async () => {
    const response = await axiosInstance.get<ApiResponse<Product[]>>('/product/featured');

    return response.data.data;
  });
}
