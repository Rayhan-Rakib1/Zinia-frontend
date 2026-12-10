'use server';

import { axiosInstance, type ApiResponse } from '@/lib/api/axios';
import { apiAction } from '@/lib/api/handler';
import type { Category, GetCategoriesResult } from '@/types/api/category.types';

export async function getCategories(): Promise<GetCategoriesResult> {
  return apiAction(async () => {
    const response = await axiosInstance.get<ApiResponse<Category[]>>('/category');

    return response.data.data;
  });
}
