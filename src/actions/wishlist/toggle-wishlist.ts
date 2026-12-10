"use server";

import { cookies } from "next/headers";
import { serverApiClient } from "@/lib/api/server-client";
import axios, { AxiosError } from "axios";
import type { ToggleWishlistInput, ToggleWishlistResult, Wishlist } from "@/types/api/wishlist.types";

type ToggleWishlistResponse = Wishlist & {
  session_id?: string;
};

type ApiErrorResponse = {
  message?: string;
};

export async function toggleWishlistAction(input: ToggleWishlistInput): Promise<ToggleWishlistResult> {
  try {
    const response = await serverApiClient.post<ToggleWishlistResponse>("/wishlist/toggle", input);
    const sessionId = response.data?.data?.session_id;

    if (sessionId) {
      (await cookies()).set("session_id", sessionId, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 30,
      });
    }

    return {
      success: true,
      data: response.data.data,
      message: response.data.message,
    };
  } catch (error) {
    const message = axios.isAxiosError(error)
      ? (error as AxiosError<ApiErrorResponse>).response?.data?.message || error.message
      : error instanceof Error
        ? error.message
        : "Failed to update wishlist";

    return {
      success: false,
      error: message,
    };
  }
}
