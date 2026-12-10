'use server';

import { axiosInstance, type ApiResponse } from '@/lib/api/axios';
import { apiAction } from '@/lib/api/handler';
import type { Category } from '@/types/api/category.types';

export interface GetFeaturedCategoriesSuccess {
  success: true;
  data: Category[];
}

export interface GetFeaturedCategoriesError {
  success: false;
  error: string;
}

export type GetFeaturedCategoriesResult = GetFeaturedCategoriesSuccess | GetFeaturedCategoriesError;

export async function getFeaturedCategories(children = true): Promise<GetFeaturedCategoriesResult> {
  return apiAction(async () => {
    const response = await axiosInstance.get<ApiResponse<Category[]>>('/category/featured', {
      params: { children },
    });

    return response.data.data;
  });
}
