'use client';

import { ProductCardInfo } from '@/components/home/product-card/ProductCardInfo';
import { ProductImageCarousel } from '@/components/home/product-card/ProductImageCarousel';
import { VariantSelectDialog } from '@/components/cart/VariantSelectDialog';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { calculateDiscountPercentage, getProductDetailUrl } from '@/lib/utils';
import * as pixel from '@/lib/meta-pixel';
import { Product, ProductVariant } from '@/types';
import { useRouter } from 'next/navigation';
import { useCallback, useRef, useState } from 'react';

interface ProductCardProps {
  product: Product;
}

interface ProductCardPricing {
  displayPrice?: number;
  displayComparePrice?: number;
}

export default function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);

  const [showVariantDialog, setShowVariantDialog] = useState(false);
  const [showWishlistVariantDialog, setShowWishlistVariantDialog] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isAddingToWishlist, setIsAddingToWishlist] = useState(false);

  const { _id, name, type, variants } = product;
  const productImages = product.images ?? [];
  const productUrl = getProductDetailUrl(product);
  const categoryLabel = getCategoryLabel(product);
  const { displayPrice, displayComparePrice } = getProductCardPricing(product);
  const discount = calculateDiscountPercentage(displayComparePrice || 0, displayPrice || 0);
  const isVariableProduct = type === 'VARIABLE';
  const isSimpleProduct = type === 'SIMPLE';
  const isInStock = isProductInStock(product);
  const wishlisted = isWishlisted(_id);

  const navigateToProduct = useCallback(() => {
    router.push(productUrl);
  }, [productUrl, router]);

  const handleCardPointerDown = useCallback((event: React.PointerEvent<HTMLElement>) => {
    pointerStartRef.current = isInteractiveTarget(event.target)
      ? null
      : { x: event.clientX, y: event.clientY };
  }, []);

  const handleCardPointerUp = useCallback((event: React.PointerEvent<HTMLElement>) => {
    if (isInteractiveTarget(event.target) || !pointerStartRef.current) {
      pointerStartRef.current = null;
      return;
    }

    const deltaX = event.clientX - pointerStartRef.current.x;
    const deltaY = event.clientY - pointerStartRef.current.y;
    pointerStartRef.current = null;

    if (Math.hypot(deltaX, deltaY) <= 10) navigateToProduct();
  }, [navigateToProduct]);

  const handleCardKeyDown = useCallback((event: React.KeyboardEvent<HTMLElement>) => {
    if ((event.key !== 'Enter' && event.key !== ' ') || isInteractiveTarget(event.target)) return;

    event.preventDefault();
    navigateToProduct();
  }, [navigateToProduct]);

  const handleCartClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();

    if (isVariableProduct) {
      setShowVariantDialog(true);
      return;
    }

    if (isSimpleProduct) void handleAddSimpleProduct();
  };

  const handleAddSimpleProduct = async () => {
    return withCartLoading(async () => {
      const success = await addToCart({ product: _id, quantity: 1 });
      trackAddToCart(success, displayPrice);
      return success;
    });
  };

  const handleAddVariantProduct = async (variantId: string) => {
    return withCartLoading(async () => {
      const success = await addToCart({ product: _id, quantity: 1, variant: variantId });
      const selectedVariant = variants?.find((variant) => variant._id === variantId);
      trackAddToCart(success, selectedVariant?.price ?? displayPrice);
      return success;
    });
  };

  const handleWishlistClick = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();

    if (isVariableProduct) {
      setShowWishlistVariantDialog(true);
      return;
    }

    await withWishlistLoading(() => toggleWishlist({ product: _id }));
  };

  const handleWishlistVariantProduct = async (variantId: string) => {
    await withWishlistLoading(() => toggleWishlist({ product: _id, variant: variantId }));
  };

  const withCartLoading = async (operation: () => Promise<boolean>) => {
    setIsAddingToCart(true);
    try {
      return await operation();
    } catch (error) {
      console.error('Failed to add to cart:', error);
      return false;
    } finally {
      setIsAddingToCart(false);
    }
  };

  const withWishlistLoading = async (operation: () => Promise<unknown>) => {
    setIsAddingToWishlist(true);
    try {
      await operation();
    } finally {
      setIsAddingToWishlist(false);
    }
  };

  const trackAddToCart = (success: boolean, value?: number) => {
    if (!success) return;

    pixel.addToCart({
      content_ids: [_id],
      content_type: 'product',
      content_name: name,
      value: value ?? 0,
      currency: 'BDT',
    });
  };

  return (
    <>
      <article
        role="link"
        tabIndex={0}
        onPointerDown={handleCardPointerDown}
        onPointerUp={handleCardPointerUp}
        onKeyDown={handleCardKeyDown}
        className="group relative flex h-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-lg hover:shadow-slate-950/10"
      >
        <ProductImageCarousel
          productImages={productImages}
          productName={name}
          discount={discount}
          isInStock={isInStock}
          wishlisted={wishlisted}
          isAddingToWishlist={isAddingToWishlist}
          onWishlistClick={handleWishlistClick}
        />

        <ProductCardInfo
          categoryLabel={categoryLabel}
          productName={name}
          productUrl={productUrl}
          displayPrice={displayPrice}
          displayComparePrice={displayComparePrice}
          discount={discount}
          isAddingToCart={isAddingToCart}
          isInStock={isInStock}
          onCartClick={handleCartClick}
        />
      </article>

      {isVariableProduct && (
        <VariantSelectDialog
          product={product}
          open={showVariantDialog}
          onOpenChange={setShowVariantDialog}
          onAddToCart={handleAddVariantProduct}
        />
      )}

      {isVariableProduct && (
        <VariantSelectDialog
          product={product}
          open={showWishlistVariantDialog}
          onOpenChange={setShowWishlistVariantDialog}
          onAddToCart={handleWishlistVariantProduct}
          title="Select Wishlist Variant"
          description={`Choose a variant to save for ${product.name}`}
          actionLabel="Add to Wishlist"
          loadingLabel="Saving..."
        />
      )}
    </>
  );
}

function getCategoryLabel(product: Product) {
  if (product.category_path?.length) {
    return product.category_path.map((category) => category.name).join(' / ');
  }

  return product.category?.name;
}

function getProductCardPricing(product: Product): ProductCardPricing {
  if (product.type !== 'VARIABLE' || !product.variants?.length) {
    return {
      displayPrice: product.price,
      displayComparePrice: product.compare_at_price,
    };
  }

  const lowestPriceVariant = getLowestActivePriceVariant(product.variants);

  return {
    displayPrice: lowestPriceVariant?.price ?? product.price,
    displayComparePrice: lowestPriceVariant?.compare_at_price ?? product.compare_at_price,
  };
}

function getLowestActivePriceVariant(variants: ProductVariant[]) {
  return variants
    .filter((variant) => variant.is_active)
    .reduce<ProductVariant | undefined>((lowestVariant, variant) => {
      if (!lowestVariant || variant.price < lowestVariant.price) return variant;
      return lowestVariant;
    }, undefined);
}

function isProductInStock(product: Product) {
  if (product.type === 'SIMPLE') return (product.stock_quantity || 0) > 0;
  return product.variants?.some((variant) => variant.is_active && variant.stock_quantity > 0) ?? false;
}

function isInteractiveTarget(target: EventTarget | null) {
  return target instanceof HTMLElement && Boolean(target.closest('button, a, [data-card-interactive="true"]'));
}

export function ProductCardSkeleton() {
  return (
    <article
      className="overflow-hidden rounded-lg border border-border bg-card shadow-sm"
      role="status"
      aria-live="polite"
      aria-label="Loading product information"
    >
      <div className="relative aspect-square overflow-hidden bg-white">
        <div className="absolute left-3 top-3 h-6 w-20 animate-pulse rounded-full bg-muted" />
        <div className="absolute right-3 top-3 size-8 animate-pulse rounded-full bg-muted" />
        <div className="absolute inset-x-8 inset-y-10 animate-pulse rounded-md bg-muted" />
        <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 items-center gap-0.5 rounded-full border border-white/30 bg-white/25 px-1 py-0.5 shadow-sm shadow-slate-950/10 backdrop-blur-md">
          <div className="h-1 w-3 animate-pulse rounded-full bg-muted" />
          <div className="size-1 animate-pulse rounded-full bg-muted/80" />
          <div className="size-1 animate-pulse rounded-full bg-muted/80" />
        </div>
      </div>
      <div className="border-t border-border bg-card p-4">
        <div className="mb-3">
          <div className="mb-2 h-3 w-28 animate-pulse rounded-full bg-muted" />
          <div className="mb-2 h-4 w-4/5 animate-pulse rounded-full bg-muted" />
          <div className="flex items-baseline gap-2">
            <div className="h-6 w-20 animate-pulse rounded-full bg-muted" />
            <div className="h-4 w-16 animate-pulse rounded-full bg-muted" />
          </div>
        </div>
        <div className="h-10 w-full animate-pulse rounded-md bg-muted" />
      </div>
      <span className="sr-only">Loading product card</span>
    </article>
  );
}
