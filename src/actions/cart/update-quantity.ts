'use server';

import { apiAction } from '@/lib/api/handler';
import { serverApiClient } from '@/lib/api/server-client';
import { Cart, UpdateQuantityInput, UpdateQuantityResult } from '@/types/api/cart.types';

export async function updateQuantityAction(input: UpdateQuantityInput): Promise<UpdateQuantityResult> {
  return apiAction(async () => {
    const response = await serverApiClient.patch<Cart>('/cart/update-quantity', input);
    return response.data.data;
  });
}
