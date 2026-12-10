'use server';

import { apiAction } from '@/lib/api/handler';
import { serverApiClient } from '@/lib/api/server-client';
import { Cart, RemoveFromCartInput, RemoveFromCartResult } from '@/types/api/cart.types';

export async function removeFromCartAction(input: RemoveFromCartInput): Promise<RemoveFromCartResult> {
  return apiAction(async () => {
    const response = await serverApiClient.delete<Cart>('/cart/remove-item', { data: input });
    return response.data.data;
  });
}
