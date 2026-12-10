"use server";

import { apiAction } from "@/lib/api/handler";
import { serverApiClient } from "@/lib/api/server-client";
import type { GetWishlistResult, Wishlist } from "@/types/api/wishlist.types";

export async function getWishlistAction(): Promise<GetWishlistResult> {
  return apiAction(async () => {
    const response = await serverApiClient.get<Wishlist>("/wishlist/my-wishlist");
    return response.data.data;
  });
}
