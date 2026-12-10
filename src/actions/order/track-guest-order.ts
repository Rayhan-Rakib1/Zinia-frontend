"use server";

import axios from "axios";

import { serverApiClient } from "@/lib/api/server-client";
import type { Order } from "@/types/api/order.types";

export type TrackGuestOrderState = {
  phase: "idle" | "success" | "error";
  message: string;
  order: Order | null;
};

function getErrorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    const message = error.response?.data?.message;

    if (status === 404) {
      return "Order not found";
    }

    if (typeof message === "string" && message.trim()) {
      return message;
    }
  }

  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }

  return "Order not found";
}

export async function trackGuestOrderAction(
  _previousState: TrackGuestOrderState,
  formData: FormData,
): Promise<TrackGuestOrderState> {
  const orderReference = String(formData.get("order_reference") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();

  if (!orderReference || !phone) {
    return {
      phase: "error",
      message: "Please enter both your order reference and phone number.",
      order: null,
    };
  }

  try {
    const response = await serverApiClient.post<Order>("/order/track", {
      order_reference: orderReference,
      phone,
    });

    return {
      phase: "success",
      message: "Order verified successfully.",
      order: response.data.data,
    };
  } catch (error: unknown) {
    return {
      phase: "error",
      message: getErrorMessage(error),
      order: null,
    };
  }
}
