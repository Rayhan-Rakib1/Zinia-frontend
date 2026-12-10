"use client";

import { useRouter } from "next/navigation";
import { HeartOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWishlist } from "@/contexts/WishlistContext";

export function WishlistRemoveButton({
  product,
  variant,
}: {
  product: string;
  variant?: string | null;
}) {
  const router = useRouter();
  const { toggleWishlist } = useWishlist();

  const handleRemove = async () => {
    await toggleWishlist({ product, variant });
    router.refresh();
  };

  return (
    <Button type="button" variant="outline" size="sm" className="gap-2" onClick={handleRemove}>
      <HeartOff className="size-4" />
      Remove
    </Button>
  );
}
