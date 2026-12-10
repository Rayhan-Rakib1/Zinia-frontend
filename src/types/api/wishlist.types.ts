import type { Product } from "@/types/api/product.types";

export interface WishlistItem {
  _id: string;
  session_id?: string | null;
  customer_id?: string | null;
  product: Product;
  variant?: {
    _id: string;
    sku?: string;
    price: number;
    compare_at_price?: number;
    stock_quantity: number;
    variant: Array<{
      name: string;
      value: string;
    }>;
    is_active: boolean;
  } | null;
  created_at: string;
  updated_at: string;
}

export interface Wishlist {
  items: WishlistItem[];
  total_items: number;
  session_id?: string;
  is_wishlisted?: boolean;
}

export interface ToggleWishlistInput {
  product: string;
  variant?: string | null;
}

export type GetWishlistResult =
  | { success: true; data: Wishlist }
  | { success: false; error: string };

export type ToggleWishlistResult =
  | { success: true; data: Wishlist; message?: string }
  | { success: false; error: string };
