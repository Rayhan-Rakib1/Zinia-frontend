"use server";

import { apiAction } from "@/lib/api/handler";
import { serverApiClient } from "@/lib/api/server-client";
import type { Order } from "@/types/api/order.types";

export type GetMyOrderDetailsResult =
    | { success: true; data: Order }
    | { success: false; error: string };

export async function getMyOrderDetailsAction(id: string): Promise<GetMyOrderDetailsResult> {
    return apiAction(async () => {
        const response = await serverApiClient.get<Order>(`/order/my-orders/${id}`);
        return response.data.data;
    });
}
