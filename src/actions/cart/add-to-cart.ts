'use server'

import { cookies } from 'next/headers';
import axios, { AxiosError } from 'axios';
import { serverApiClient } from '@/lib/api/server-client';
import { AddToCartInput, AddToCartResult, Cart } from '@/types/api/cart.types';

type ApiErrorResponse = {
  message?: string;
};

export async function addToCartAction(input: AddToCartInput): Promise<AddToCartResult> {
  try {
    const res = await serverApiClient.post<Cart>('/cart/add-item', input);
    const sessionId = res.data?.data?.session_id;
    if (sessionId) {
      const cookieStore = await cookies();
      const cookieOptions = {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
      } as const;

      cookieStore.set('session_id', sessionId, {
        ...cookieOptions,
        maxAge: 60 * 60 * 24 * 30,
      });
    }

    return {
      success: true,
      data: res.data.data,
      message: res.data.message,
    };
  } catch (error) {
    const message = axios.isAxiosError(error)
      ? (error as AxiosError<ApiErrorResponse>).response?.data?.message || error.message
      : error instanceof Error
        ? error.message
        : 'Failed to add product to cart';

    return {
      success: false,
      error: message,
    };
  }
}
