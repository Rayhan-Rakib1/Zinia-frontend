"use client";

import { Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useWishlist } from "@/contexts/WishlistContext";
import { cn } from "@/lib/utils";

interface WishlistNavbarTriggerProps {
  className?: string;
}

export function WishlistNavbarTrigger({ className }: WishlistNavbarTriggerProps) {
  const { totalItems, setIsOpen } = useWishlist();

  return (
    <button
      className={cn(
        "relative flex min-w-15 flex-col items-center justify-center gap-1 rounded-lg px-2 py-1 outline-none select-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-primary",
        className
      )}
      onClick={() => setIsOpen(true)}
      aria-label={`Wishlist with ${totalItems} items`}
      type="button"
    >
      <div className="relative">
        <Heart className="h-5 w-5" />
        {totalItems > 0 && (
          <Badge
            variant="destructive"
            className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full p-0 text-[10px]"
          >
            {totalItems > 9 ? "9+" : totalItems}
          </Badge>
        )}
      </div>
      <span className="text-xs font-medium">Wishlist</span>
    </button>
  );
}
