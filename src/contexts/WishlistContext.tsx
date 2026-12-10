"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { getWishlistAction, toggleWishlistAction } from "@/actions/wishlist";
import type { ToggleWishlistInput, Wishlist } from "@/types/api/wishlist.types";

interface WishlistContextType {
  wishlist: Wishlist | null;
  isLoading: boolean;
  isOpen: boolean;
  totalItems: number;
  setIsOpen: (open: boolean) => void;
  fetchWishlist: () => Promise<void>;
  isWishlisted: (productId: string, variantId?: string | null) => boolean;
  toggleWishlist: (input: ToggleWishlistInput) => Promise<boolean>;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

const getWishlistKey = (productId: string, variantId?: string | null) => `${productId}:${variantId || ""}`;

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = useState<Wishlist | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const wishlistKeys = useMemo(() => {
    return new Set(
      wishlist?.items.map((item) => getWishlistKey(item.product._id, item.variant?._id)) || []
    );
  }, [wishlist]);

  const fetchWishlist = useCallback(async () => {
    setIsLoading(true);
    try {
      const result = await getWishlistAction();
      if (result.success) {
        setWishlist(result.data);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  const isWishlisted = useCallback(
    (productId: string, variantId?: string | null) => wishlistKeys.has(getWishlistKey(productId, variantId)),
    [wishlistKeys]
  );

  const toggleWishlist = useCallback(async (input: ToggleWishlistInput) => {
    setIsLoading(true);
    try {
      const result = await toggleWishlistAction(input);
      if (!result.success) {
        toast.error(result.error);
        return false;
      }

      setWishlist(result.data);
      toast.success(result.data.is_wishlisted ? "Added to wishlist" : "Removed from wishlist");
      return !!result.data.is_wishlisted;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isActive = true;

    queueMicrotask(() => {
      if (isActive) {
        void fetchWishlist();
      }
    });

    return () => {
      isActive = false;
    };
  }, [fetchWishlist]);

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        isLoading,
        isOpen,
        totalItems: wishlist?.total_items || 0,
        setIsOpen,
        fetchWishlist,
        isWishlisted,
        toggleWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}
