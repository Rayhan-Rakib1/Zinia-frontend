"use server";

import { apiAction } from "@/lib/api/handler";
import { serverApiClient } from "@/lib/api/server-client";
import type { Address, GetAddressesResult } from "@/types/api/address.types";

export async function getAddressesAction(): Promise<GetAddressesResult> {
  return apiAction(async () => {
    const response = await serverApiClient.get<Address[]>("/address/my-addresses");
    return response.data.data || [];
  });
}
