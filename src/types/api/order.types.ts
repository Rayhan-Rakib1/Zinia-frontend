import type { CartItem } from "./cart.types";

export type CheckoutSource = "CART" | "BUY_NOW";

export interface BuyNowInput {
  product: string;
  quantity: number;
  variant?: string;
}

export interface CustomerCheckoutInput {
  name: string;
  phone: string;
  email?: string;
}

export interface ShippingCheckoutInput {
  label?: string;
  district: string;
  city?: string;
  area?: string;
  address_line: string;
  customer_notes?: string;
}

export interface CartPlaceOrderInput {
  source: "CART";
  customer: CustomerCheckoutInput;
  shipping: ShippingCheckoutInput;
  payment_method: "COD";
  coupon_code?: string;
}

export interface BuyNowPlaceOrderInput {
  source: "BUY_NOW";
  customer: CustomerCheckoutInput;
  shipping: ShippingCheckoutInput;
  payment_method: "COD";
  buy_now: BuyNowInput;
  coupon_code?: string;
}

export type PlaceOrderInput = CartPlaceOrderInput | BuyNowPlaceOrderInput;

export type CheckoutPreviewInput =
  | { source: "CART"; coupon_code?: string }
  | { source: "BUY_NOW"; buy_now: BuyNowInput; coupon_code?: string };

export interface AppliedCoupon {
  coupon_id?: string;
  coupon_code: string;
  coupon_type: "PERCENTAGE" | "FIXED" | "FREE_SHIPPING";
  discount_value: number | null;
  discount_applied: number;
  shipping_discount_applied?: number;
  max_discount_amount?: number;
}

export interface CheckoutPreview {
  items: CartItem[];
  total_items: number;
  subtotal: number;
  shipping_cost: number;
  base_shipping_cost?: number;
  discount: number;
  item_discount?: number;
  coupon_discount?: number;
  shipping_discount?: number;
  coupon?: AppliedCoupon | null;
  total: number;
}

export interface Order {
  _id: string;
  order_number: string;
  order_search_key?: string;
  order_short_code?: string;
  item_count?: number;
  session_id?: string | null;
  customer?: string | {
    _id: string;
    name: string;
    email?: string | null;
    phone?: string | null;
    profile_picture?: string | null;
    status?: "ACTIVE" | "BLOCKED";
    created_at?: string;
    updated_at?: string;
  } | null;
  shipping_full_name?: string;
  shipping_phone?: string;
  shipping_area?: string;
  shipping_address_line?: string;
  shipping_city?: string;
  shipping_district?: string;
  subtotal: number;
  shipping_cost: number;
  discount: number;
  total: number;
  coupon?: AppliedCoupon | null;
  status: string;
  payment_method: "COD";
  payment_status: string;
  courier_name?: string | null;
  tracking_number?: string | null;
  confirmed_at?: string | null;
  processing_at?: string | null;
  shipped_at?: string | null;
  delivered_at?: string | null;
  completed_at?: string | null;
  cancelled_at?: string | null;
  returned_at?: string | null;
  refunded_at?: string | null;
  order_items?: OrderItem[];
  created_at: string;
  updated_at?: string;
}

export interface OrderItem {
  _id: string;
  product_name: string;
  variant_name?: string | null;
  product_image?: string | null;
  unit_price: number;
  compare_at_price?: number;
  quantity: number;
  subtotal: number;
  discount?: number;
  total?: number;
}

export type PlaceOrderResult =
  | { success: true; data: Order; message?: string }
  | { success: false; error: string };

export type PreviewOrderResult =
  | { success: true; data: CheckoutPreview; message?: string }
  | { success: false; error: string };

export type GetMyOrdersResult =
  | { success: true; data: Order[] }
  | { success: false; error: string };
