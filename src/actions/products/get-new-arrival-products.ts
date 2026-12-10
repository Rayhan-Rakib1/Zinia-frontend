'use server';

import { axiosInstance, type ApiResponse } from '@/lib/api/axios';
import { apiAction } from '@/lib/api/handler';
import type { Product, GetNewArrivalProductsResult } from '@/types/api/product.types';

export async function getNewArrivalProducts(
  limit: number = 8
): Promise<GetNewArrivalProductsResult> {
  return apiAction(async () => {
    const response = await axiosInstance.get<ApiResponse<Product[]>>('/product/new-arrivals', {
      params: { limit },
    });

    return response.data.data;
  });
}
