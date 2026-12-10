"use server";

import { serverApiClient } from "@/lib/api/server-client";
import type { CheckoutPreview, CheckoutPreviewInput, PreviewOrderResult } from "@/types/api/order.types";

function getErrorMessage(error: unknown) {
  if (
    typeof error === "object" &&
    error !== null &&
    "response" in error &&
    typeof error.response === "object" &&
    error.response !== null &&
    "data" in error.response &&
    typeof error.response.data === "object" &&
    error.response.data !== null &&
    "message" in error.response.data &&
    typeof error.response.data.message === "string"
  ) {
    return error.response.data.message;
  }

  if (error instanceof Error) return error.message;
  return "Failed to load checkout preview";
}

export async function previewOrderAction(input: CheckoutPreviewInput): Promise<PreviewOrderResult> {
  try {
    const response = await serverApiClient.post<CheckoutPreview>("/order/preview", input);

    return {
      success: true,
      data: response.data.data,
      message: response.data.message,
    };
  } catch (error: unknown) {
    return {
      success: false,
      error: getErrorMessage(error),
    };
  }
}
