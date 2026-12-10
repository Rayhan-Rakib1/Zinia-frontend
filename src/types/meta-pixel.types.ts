export interface ViewContentPayload {
  content_ids: string[]
  content_type: "product"
  content_name: string
  value: number
  currency: string
}

export interface AddToCartPayload {
  content_ids: string[]
  content_type: "product"
  content_name: string
  value: number
  currency: string
}

export interface InitiateCheckoutPayload {
  num_items: number
  value: number
  currency: string
}

export interface PurchasePayload {
  content_ids: string[]
  content_type: "product"
  value: number
  currency: string
  num_items: number
}

export interface SearchPayload {
  search_string: string
}

export type PixelEvent =
  | "PageView"
  | "ViewContent"
  | "AddToCart"
  | "InitiateCheckout"
  | "Purchase"
  | "Search"
