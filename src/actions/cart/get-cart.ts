'use server';

import { apiAction } from '@/lib/api/handler';
import { serverApiClient } from '@/lib/api/server-client';
import { Cart, GetCartResult } from '@/types/api/cart.types';

export async function getCartAction(): Promise<GetCartResult> {
  return apiAction(async () => {
    const response = await serverApiClient.get<Cart>('/cart/my-cart');
    return response.data.data;
  });
}
