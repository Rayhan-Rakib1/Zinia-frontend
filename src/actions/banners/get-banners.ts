'use server';

import { axiosInstance, type ApiResponse } from '@/lib/api/axios';
import { apiAction } from '@/lib/api/handler';
import type { BannerGroup, BannerPosition, GetBannersResult } from '@/types/api/banner.types';

export async function getBanners(position?: BannerPosition): Promise<GetBannersResult> {
  return apiAction(async () => {
    const response = await axiosInstance.get<ApiResponse<BannerGroup[]>>('/banner', {
      params: position ? { position } : undefined,
    });

    return response.data.data;
  });
}
