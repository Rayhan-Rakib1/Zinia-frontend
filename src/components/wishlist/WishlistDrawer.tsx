"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, Heart, Loader2, ShoppingBag, Trash2, X } from "lucide-react";
import { useWishlist } from "@/contexts/WishlistContext";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { formatCurrency, getImageUrl } from "@/lib/utils";
import { getProductUrl, getShopUrl } from "@/lib/urls";
import type { WishlistItem } from "@/types/api/wishlist.types";

export function WishlistDrawer() {
  const { wishlist, isLoading, isOpen, setIsOpen, toggleWishlist } = useWishlist();
  const [pendingItemId, setPendingItemId] = useState<string | null>(null);
  const items = wishlist?.items || [];

  const handleRemove = async (item: WishlistItem) => {
    setPendingItemId(item._id);

    try {
      await toggleWishlist({
        product: item.product._id,
        variant: item.variant?._id,
      });
    } finally {
      setPendingItemId(null);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent
        side="right"
        className="right-0 mr-0 flex w-full flex-col gap-0 overflow-x-hidden border-r-0 p-0 sm:max-w-md"
        showCloseButton={false}
      >
        <SheetHeader className="border-b p-4">
          <div className="flex items-center justify-between gap-3">
            <SheetTitle className="flex min-w-0 items-center gap-2 text-base sm:text-lg">
              <Heart className="h-5 w-5 flex-shrink-0" />
              Wishlist ({items.length} {items.length === 1 ? "item" : "items"})
            </SheetTitle>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 flex-shrink-0"
              onClick={() => setIsOpen(false)}
              aria-label="Close wishlist"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-x-hidden overflow-y-auto [scrollbar-gutter:auto] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <div className="py-3 pl-3 pr-3 sm:py-5 sm:pl-5 sm:pr-5">
            {isLoading && !wishlist ? (
              <div className="space-y-3">
                <WishlistItemSkeleton />
                <WishlistItemSkeleton />
                <WishlistItemSkeleton />
              </div>
            ) : items.length === 0 ? (
              <div className="flex min-h-80 flex-col items-center justify-center text-center">
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                  <Heart className="h-10 w-10 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">Your wishlist is empty</h3>
                <p className="mb-6 max-w-sm text-sm text-muted-foreground">
                  Save items you love by clicking the heart icon on any product.
                </p>
                <Link href={getShopUrl()} onClick={() => setIsOpen(false)}>
                  <Button className="gap-2">
                    <ShoppingBag className="h-4 w-4" />
                    Start Shopping
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {items.map((item) => (
                  <WishlistItemRow
                    key={item._id}
                    item={item}
                    onRemove={handleRemove}
                    onNavigate={() => setIsOpen(false)}
                    isLoading={pendingItemId === item._id}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function WishlistItemRow({
  item,
  onRemove,
  onNavigate,
  isLoading,
}: {
  item: WishlistItem;
  onRemove: (item: WishlistItem) => Promise<void>;
  onNavigate: () => void;
  isLoading: boolean;
}) {
  const product = item.product;
  const price = item.variant?.price ?? product.price ?? 0;
  const compareAtPrice = item.variant?.compare_at_price ?? product.compare_at_price;
  const variantLabel = item.variant?.variant?.length
    ? item.variant.variant.map((variant) => `${variant.name}: ${variant.value}`).join(" / ")
    : "Default";
  const stockLabel = item.variant
    ? item.variant.stock_quantity > 0
      ? `${item.variant.stock_quantity} available`
      : "Out of stock"
    : product.status === "ACTIVE"
      ? "Available"
      : product.status.replaceAll("_", " ").toLowerCase();
  const isAvailable = item.variant ? item.variant.stock_quantity > 0 : product.status === "ACTIVE";

  return (
    <div className="flex min-w-0 gap-3 rounded-lg border bg-background p-3 shadow-sm">
      <Link
        href={getProductUrl(product)}
        onClick={onNavigate}
        className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded bg-muted/30 sm:h-20 sm:w-20"
      >
        <img
          src={getImageUrl(product.images?.[0])}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-contain p-2"
        />
      </Link>

      <div className="min-w-0 flex-1">
        <div className="mb-2 flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <Link
              href={getProductUrl(product)}
              onClick={onNavigate}
              className="line-clamp-2 text-sm font-medium leading-snug transition-colors hover:text-primary"
            >
              {product.name}
            </Link>
            <div className="mt-1 space-y-0.5 text-xs text-muted-foreground">
              <p className="line-clamp-1">{variantLabel}</p>
              {product.category?.name ? <p className="line-clamp-1">{product.category.name}</p> : null}
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 flex-shrink-0"
            onClick={() => onRemove(item)}
            disabled={isLoading}
            type="button"
          >
            {isLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin text-muted-foreground" />
            ) : (
              <Trash2 className="h-3.5 w-3.5 text-muted-foreground hover:text-destructive" />
            )}
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="text-sm font-bold text-primary sm:text-base">
              {formatCurrency(price)}
            </span>
            {compareAtPrice && compareAtPrice > price ? (
              <span className="text-xs text-muted-foreground line-through sm:text-sm">
                {formatCurrency(compareAtPrice)}
              </span>
            ) : null}
          </div>

          <div className="ml-auto flex flex-shrink-0 items-center gap-2">
            <span
              className={`rounded-full border px-2 py-1 text-[11px] font-semibold leading-none ${
                isAvailable
                  ? "border-green-200 bg-green-50 text-green-700"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {stockLabel}
            </span>
            <Link href={getProductUrl(product)} onClick={onNavigate}>
              <Button size="icon" variant="outline" className="h-8 w-8" aria-label={`View ${product.name}`}>
                <Eye className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function WishlistItemSkeleton() {
  return (
    <div className="flex min-w-0 animate-pulse gap-3 rounded-lg border bg-background p-3 shadow-sm">
      <div className="h-16 w-16 flex-shrink-0 rounded bg-muted sm:h-20 sm:w-20" />
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 py-1">
        <div className="space-y-2">
          <div className="h-3.5 w-4/5 rounded-full bg-muted" />
          <div className="h-3 w-1/2 rounded-full bg-muted" />
        </div>
        <div className="flex items-center justify-between gap-3">
          <div className="h-4 w-24 rounded-full bg-muted" />
          <div className="h-8 w-28 rounded-md bg-muted" />
        </div>
      </div>
    </div>
  );
}
