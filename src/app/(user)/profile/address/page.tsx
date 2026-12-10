import { redirect } from "next/navigation";
import { Metadata } from "next";
import { getCurrentCustomer } from "@/actions/auth/auth";
import { getAddressesAction } from "@/actions/address";
import { AddressManager } from "@/components/profile/AddressManager";
import { privateRobots } from "@/lib/seo";

export const metadata: Metadata = {
  title: "My Addresses",
  description: "Manage saved delivery addresses",
  robots: privateRobots,
  alternates: {
    canonical: "/profile/address",
  },
};

export default async function AddressPage() {
  const customer = await getCurrentCustomer();

  if (!customer) {
    redirect("/auth/sign-in");
  }

  const addressesResult = await getAddressesAction();
  const addresses = addressesResult.success ? addressesResult.data : [];

  return (
    <div className="space-y-4 sm:space-y-6">
      <AddressManager initialAddresses={addresses} />
    </div>
  );
}
