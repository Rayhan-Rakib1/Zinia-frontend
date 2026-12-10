'use client';

import { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { formatCurrency, getImageUrl } from '@/lib/utils';
import { Minus, Plus, Trash2, ShoppingBag, X } from 'lucide-react';
import { CartItem } from '@/types/api/cart.types';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';
import { getCartCheckoutUrl } from '@/lib/checkout';
import { getProductUrl, getShopUrl } from '@/lib/urls';
import { toast } from 'sonner';

interface CartDrawerProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function CartDrawer({ open: controlledOpen, onOpenChange }: CartDrawerProps) {
  const { cart, isLoading, isOpen: contextIsOpen, setIsOpen: setContextIsOpen, updateQuantity, removeFromCart } = useCart();
  const [pendingItemId, setPendingItemId] = useState<string | null>(null);
  const [optimisticQuantities, setOptimisticQuantities] = useState<Record<string, number>>({});

  // Support both controlled and uncontrolled modes
  const isOpen = controlledOpen !== undefined ? controlledOpen : contextIsOpen;
  const setIsOpen = onOpenChange || setContextIsOpen;

  const handleQuantityChange = async (item: CartItem, newQuantity: number) => {
    const itemId = item._id;
    const originalQuantity = item.quantity;
    const availableQuantity = item.variant?.stock_quantity ?? item.product.stock_quantity ?? 0;

    if (newQuantity > availableQuantity) {
      toast.error(`Only ${availableQuantity} item(s) available`);
      return;
    }

    if (newQuantity >= 1) {
      setOptimisticQuantities(prev => ({ ...prev, [itemId]: newQuantity }));
    }
    setPendingItemId(itemId);

    let success = false;
    try {
      if (newQuantity < 1) {
        success = await removeFromCart({
          product: item.product._id,
          variant: item.variant?._id,
        });
      } else {
        success = await updateQuantity({
          product: item.product._id,
          quantity: newQuantity,
          variant: item.variant?._id,
        });
      }
    } finally {
      setPendingItemId(null);
    }

    if (newQuantity >= 1) {
      if (success) {
        setOptimisticQuantities(prev => {
          const next = { ...prev };
          delete next[itemId];
          return next;
        });
      } else {
        setOptimisticQuantities(prev => ({ ...prev, [itemId]: originalQuantity }));
        setTimeout(() => {
          setOptimisticQuantities(prev => {
            const next = { ...prev };
            delete next[itemId];
            return next;
          });
        }, 100);
      }
    }
  };

  const handleRemove = async (item: CartItem) => {
    setPendingItemId(item._id);

    try {
      await removeFromCart({
        product: item.product._id,
        variant: item.variant?._id,
      });
    } finally {
      setPendingItemId(null);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent side="right" className="right-0 mr-0 flex w-full flex-col gap-0 overflow-x-hidden border-r-0 p-0 sm:max-w-md" showCloseButton={false}>
        <SheetHeader className="p-4 border-b">
          <div className="flex items-center justify-between gap-3">
            <SheetTitle className="flex min-w-0 items-center gap-2 text-base sm:text-lg">
              <ShoppingBag className="h-5 w-5 flex-shrink-0" />
              Shopping Cart ({cart?.total_items || 0} items)
            </SheetTitle>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 flex-shrink-0"
              onClick={() => setIsOpen(false)}
              aria-label="Close cart"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-x-hidden overflow-y-auto [scrollbar-gutter:auto] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {/* Cart Items */}
          <div className="py-3 pl-3 pr-3 sm:py-5 sm:pl-5 sm:pr-5">
            {isLoading && !cart ? (
              <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : !cart || cart.items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <ShoppingBag className="h-16 w-16 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">Your cart is empty</h3>
                <p className="text-muted-foreground mb-4">
                  Add some products to get started
                </p>
                <Link href={getShopUrl()} onClick={() => setIsOpen(false)} className="block">
                  <Button onClick={() => setIsOpen(false)} type="button" className="w-full">
                    Browse Products
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {cart.items.map((item) => (
                  <CartItemRow
                    key={item._id}
                    item={item}
                    onQuantityChange={handleQuantityChange}
                    onRemove={handleRemove}
                    isLoading={pendingItemId === item._id}
                    optimisticQuantity={optimisticQuantities[item._id]}
                  />
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Cart Footer */}
        {cart && cart.items.length > 0 && (
          <div className="mt-auto space-y-4 border-t bg-background/95 p-4 shadow-[0_-8px_24px_rgba(0,0,0,0.06)] sm:p-5">
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between gap-4 text-muted-foreground">
                <span>Subtotal</span>
                <span className="text-right font-medium text-foreground">
                  {formatCurrency(cart.subtotal ?? cart.total_price)}
                </span>
              </div>
              {(cart.discount ?? cart.total_discount ?? 0) > 0 && (
                <div className="flex items-center justify-between gap-4 text-accent">
                  <span>Discount</span>
                  <span className="text-right font-semibold">
                    -{formatCurrency(cart.discount ?? cart.total_discount ?? 0)}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between gap-4 border-t border-dashed border-border pt-2 text-base font-bold sm:text-lg">
                <span>Total</span>
                <span className="text-right text-primary">{formatCurrency(cart.total_price)}</span>
              </div>
            </div>
            <Link
              href={getCartCheckoutUrl()}
              onClick={() => setIsOpen(false)}
              scroll={true}
              className="block"
            >
              <Button variant="secondary" className="w-full" type="button">
                Proceed to Checkout
              </Button>
            </Link>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

interface CartItemRowProps {
  item: CartItem;
  onQuantityChange: (item: CartItem, quantity: number) => Promise<void>;
  onRemove: (item: CartItem) => Promise<void>;
  isLoading: boolean;
  optimisticQuantity?: number;
}

function CartItemRow({ item, onQuantityChange, onRemove, isLoading, optimisticQuantity }: CartItemRowProps) {
  const {
    product,
    variant,
    quantity,
    price,
    compare_at_price,
  } = item;

  const displayQuantity = optimisticQuantity ?? quantity;
  const availableQuantity = variant?.stock_quantity ?? product.stock_quantity ?? 0;
  const isAtStockLimit = displayQuantity >= availableQuantity;
  const imageUrl = product.images && product.images.length > 0 ? product.images[0] : '/placeholder.jpg';
  const discount = compare_at_price && compare_at_price > price
    ? Math.round(((compare_at_price - price) / compare_at_price) * 100)
    : 0;

  return (
    <div className="flex min-w-0 gap-3 rounded-lg border bg-background p-3 shadow-sm">
      {/* Product Image */}
      <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded bg-muted/30 sm:h-20 sm:w-20">
        <img
          src={getImageUrl(imageUrl)}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-contain"
        />
        {discount > 0 && (
          <div className="absolute left-1 top-1 rounded-full border border-accent/25 bg-background/85 px-1.5 py-0.5 text-[8px] font-medium uppercase leading-none text-accent shadow-sm backdrop-blur-sm">
            {discount}%
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <div className="mb-2 flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <Link
              href={getProductUrl(product)}
              className="line-clamp-2 text-sm font-medium leading-snug transition-colors hover:text-primary"
            >
              {product.name}
            </Link>
            {variant && variant.variant && (
              <p className="mt-1 text-xs text-muted-foreground">
                {variant.variant.map((v) => v.value).join(' / ')}
              </p>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 flex-shrink-0"
            onClick={() => onRemove(item)}
            disabled={isLoading}
          >
            <Trash2 className="h-3.5 w-3.5 text-muted-foreground hover:text-destructive" />
          </Button>
        </div>

        {/* Price and Quantity */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="text-sm font-bold text-primary sm:text-base">
              {formatCurrency(price)}
            </span>
            {compare_at_price && compare_at_price > price && (
              <span className="text-xs text-muted-foreground line-through sm:text-sm">
                {formatCurrency(compare_at_price)}
              </span>
            )}
          </div>

          {/* Quantity Controls */}
          <div className="ml-auto flex flex-shrink-0 items-center rounded-md border bg-background">
            <Button
              variant="ghost"
              size="icon"
              className={`h-7 w-7 rounded-r-none ${displayQuantity === 1 ? 'text-destructive hover:text-destructive' : ''}`}
              onClick={() => displayQuantity === 1 ? onRemove(item) : onQuantityChange(item, displayQuantity - 1)}
              disabled={isLoading || displayQuantity < 1}
            >
              {displayQuantity === 1 ? <Trash2 className="h-3 w-3" /> : <Minus className="h-3 w-3" />}
            </Button>
            <span className="min-w-8 px-1 text-center text-sm font-medium">{displayQuantity}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded-l-none"
              onClick={() => onQuantityChange(item, displayQuantity + 1)}
              disabled={isLoading || isAtStockLimit}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
