'use server';

import { axiosInstance, type ApiResponse } from '@/lib/api/axios';
import { apiAction } from '@/lib/api/handler';

export interface SearchProductsInput {
  query: string;
  limit?: number;
}

export interface SearchProductResultItem {
  name: string;
  slug: string;
}

export interface SearchProductsSuccess {
  success: true;
  data: SearchProductResultItem[];
}

export interface SearchProductsError {
  success: false;
  error: string;
}

export type SearchProductsResult = SearchProductsSuccess | SearchProductsError;

export async function searchProducts(
  query: string,
  limit: number = 6
): Promise<SearchProductsResult> {
  return apiAction(async () => {
    const response = await axiosInstance.get<ApiResponse<SearchProductResultItem[]>>('/product/search', {
      params: {
        query,
        limit,
      },
    });

    return response.data.data;
  });
}
