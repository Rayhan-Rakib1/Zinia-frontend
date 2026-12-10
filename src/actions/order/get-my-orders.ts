"use server";

import { apiAction } from "@/lib/api/handler";
import { serverApiClient } from "@/lib/api/server-client";
import type { GetMyOrdersResult, Order } from "@/types/api/order.types";

export async function getMyOrdersAction(): Promise<GetMyOrdersResult> {
  return apiAction(async () => {
    const response = await serverApiClient.get<Order[]>("/order/my-orders");
    return response.data.data;
  });
}
