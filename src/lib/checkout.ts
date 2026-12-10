import type { BuyNowInput, CheckoutPreviewInput } from "@/types/api/order.types";

const SOURCE_PARAM = "source";
const PRODUCT_PARAM = "product";
const VARIANT_PARAM = "variant";
const QUANTITY_PARAM = "quantity";

export function getCartCheckoutUrl() {
  return `/checkout?${SOURCE_PARAM}=cart`;
}

export function getBuyNowCheckoutUrl(input: BuyNowInput) {
  const params = new URLSearchParams({
    [SOURCE_PARAM]: "buy_now",
    [PRODUCT_PARAM]: input.product,
    [QUANTITY_PARAM]: String(input.quantity),
  });

  if (input.variant) {
    params.set(VARIANT_PARAM, input.variant);
  }

  return `/checkout?${params.toString()}`;
}

export function parseCheckoutSearchParams(searchParams: URLSearchParams): CheckoutPreviewInput {
  const source = searchParams.get(SOURCE_PARAM);

  if (source === "buy_now") {
    const product = searchParams.get(PRODUCT_PARAM)?.trim();
    const variant = searchParams.get(VARIANT_PARAM)?.trim();
    const quantity = Number(searchParams.get(QUANTITY_PARAM));

    if (!product || !Number.isFinite(quantity) || quantity < 1) {
      return { source: "CART" };
    }

    return {
      source: "BUY_NOW",
      buy_now: {
        product,
        quantity: Math.floor(quantity),
        ...(variant ? { variant } : {}),
      },
    };
  }

  return { source: "CART" };
}

export function getCheckoutUrlForInput(input: CheckoutPreviewInput) {
  if (input.source === "BUY_NOW") {
    return getBuyNowCheckoutUrl(input.buy_now);
  }

  return getCartCheckoutUrl();
}
