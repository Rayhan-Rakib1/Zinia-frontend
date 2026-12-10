'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Heart,
  Loader2,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
  WalletCards,
  Zap,
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useCart } from '@/contexts/CartContext';
import { getBuyNowCheckoutUrl } from '@/lib/checkout';
import { useWishlist } from '@/contexts/WishlistContext';
import { calculateDiscountPercentage, cn, formatCurrency } from '@/lib/utils';
import { ProductImageGallery } from '@/components/product/ProductImageGallery';
import { getCategoryUrl, getProductUrl, getShopUrl } from '@/lib/urls';
import type { Product, ProductVariant } from '@/types/api/product.types';
import * as pixel from '@/lib/meta-pixel';

type VariantSelection = Record<string, string>;

interface ProductDetailsClientProps {
  product: Product;
}

interface DetailCollapsibleProps {
  title: string;
  children: ReactNode;
}

function DetailCollapsible({ title, children }: DetailCollapsibleProps) {
  return (
    <Collapsible defaultOpen className="rounded-lg border border-[#eadfd4] bg-white">
      <CollapsibleTrigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left">
        <span className="text-lg font-bold text-[#191512]">{title}</span>
        <ChevronDown className="size-4 text-[#756b62] transition-transform group-data-[panel-open]:rotate-180" />
      </CollapsibleTrigger>
      <CollapsibleContent className="border-t border-[#f0e7de] px-5 py-4">
        {children}
      </CollapsibleContent>
    </Collapsible>
  );
}

function getActiveVariants(product: Product) {
  return product.variants?.filter((variant) => variant.is_active) || [];
}

function getVariantSelection(variant: ProductVariant): VariantSelection {
  return variant.variant.reduce<VariantSelection>((selection, option) => {
    selection[option.name] = option.value;
    return selection;
  }, {});
}

function getBestVariant(variants: ProductVariant[]) {
  const inStockVariants = variants.filter((variant) => variant.stock_quantity > 0);
  const candidates = inStockVariants.length > 0 ? inStockVariants : variants;

  return candidates.reduce<ProductVariant | null>((best, variant) => {
    if (!best) return variant;
    return variant.price < best.price ? variant : best;
  }, null);
}

function isSameSelection(variant: ProductVariant, selection: VariantSelection) {
  return variant.variant.every((option) => selection[option.name] === option.value);
}

function getOptionGroups(variants: ProductVariant[]) {
  const groups = new Map<string, Set<string>>();

  variants.forEach((variant) => {
    variant.variant.forEach((option) => {
      if (!groups.has(option.name)) {
        groups.set(option.name, new Set<string>());
      }
      groups.get(option.name)?.add(option.value);
    });
  });

  return Array.from(groups.entries()).map(([name, values]) => ({
    name,
    values: Array.from(values),
  }));
}

export function ProductDetailsClient({ product }: ProductDetailsClientProps) {
  const router = useRouter();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const activeVariants = useMemo(() => getActiveVariants(product), [product]);
  const initialVariant = useMemo(() => getBestVariant(activeVariants), [activeVariants]);
  const [quantity, setQuantity] = useState(1);
  const [pendingAction, setPendingAction] = useState<'cart' | 'checkout' | null>(null);
  const [selection, setSelection] = useState<VariantSelection>(() =>
    initialVariant ? getVariantSelection(initialVariant) : {}
  );
  const images = product.images?.length ? product.images : [product.meta_image || undefined];

  const handleOrderOnWhatsApp = () => {
    const productUrl = `${window.location.origin}${getProductUrl(product)}`;
    const formattedPrice = displayPrice.toLocaleString();
    const formattedTotal = subtotal.toLocaleString();

    const variantDetails =
      product.type === 'VARIABLE' && selectedVariant && selectedVariant.variant?.length
        ? '\n' + selectedVariant.variant.map((opt) => `${opt.name}: ${opt.value}`).join('\n')
        : '';

    const message = `Hello! I would like to place an order with the following details:

Product: ${product.name}${variantDetails}
Price: ৳${formattedPrice}
SKU: ${sku || 'N/A'}
Quantity: ${selectedQuantity}
Total Amount: ৳${formattedTotal}

Product URL: ${productUrl}

Please confirm the order for this item and share the payment process.
Thank you!`;

    const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/[^0-9]/g, '') || '';
    const whatsappUrl = `https://api.whatsapp.com/send/?phone=${phone}&text=${encodeURIComponent(message)}&type=phone_number&app_absent=0`;
    window.open(whatsappUrl, '_blank');
  };
  const optionGroups = useMemo(() => getOptionGroups(activeVariants), [activeVariants]);
  const selectedVariant = (() => {
    if (product.type !== 'VARIABLE') return null;
    return activeVariants.find((variant) => isSameSelection(variant, selection)) || null;
  })();
  const purchaseTarget = product.type === 'VARIABLE' ? selectedVariant : null;
  const displayPrice = purchaseTarget?.price ?? product.price ?? initialVariant?.price ?? 0;
  const compareAtPrice =
    purchaseTarget?.compare_at_price ?? product.compare_at_price ?? initialVariant?.compare_at_price;
  const stockQuantity =
    product.type === 'VARIABLE'
      ? selectedVariant?.stock_quantity ?? 0
      : product.stock_quantity ?? 0;
  const selectedQuantity = Math.min(quantity, Math.max(stockQuantity, 1));
  const sku = purchaseTarget?.sku || product.sku;
  const isInStock = stockQuantity > 0;
  const discount = calculateDiscountPercentage(compareAtPrice || 0, displayPrice || 0);
  const subtotal = displayPrice * selectedQuantity;
  const categoryPath = product.category_path?.length ? product.category_path : [product.category].filter(Boolean);
  const specification = product.specification?.filter((item) => item.key && item.value) || [];
  const wishlistVariantId = selectedVariant?._id;
  const wishlisted = isWishlisted(product._id, wishlistVariantId);
  const trackedViewContent = useRef(false);

  useEffect(() => {
    if (trackedViewContent.current) return;
    trackedViewContent.current = true;
    pixel.viewContent({
      content_ids: [product._id],
      content_type: "product",
      content_name: product.name,
      value: displayPrice,
      currency: "BDT",
    });
  }, [product._id, product.name, displayPrice]);

  const updateOption = (name: string, value: string) => {
    const nextSelection = { ...selection, [name]: value };
    const exactMatch = activeVariants.find((variant) => isSameSelection(variant, nextSelection));

    if (exactMatch) {
      setSelection(nextSelection);
      return;
    }

    const compatibleVariant = activeVariants.find((variant) =>
      variant.variant.some((option) => option.name === name && option.value === value)
    );
    setSelection(compatibleVariant ? getVariantSelection(compatibleVariant) : nextSelection);
  };

  const handleQuantityChange = (direction: 'increase' | 'decrease') => {
    setQuantity((current) => {
      const currentWithinStock = Math.min(current, Math.max(stockQuantity, 1));
      if (direction === 'decrease') return Math.max(1, currentWithinStock - 1);
      return Math.min(Math.max(stockQuantity, 1), currentWithinStock + 1);
    });
  };

  const handleAddToCart = async () => {
    if (product.type === 'VARIABLE' && !selectedVariant) {
      toast.error('Please select an available variant');
      return;
    }

    if (!isInStock || selectedQuantity > stockQuantity) {
      toast.error(`Only ${stockQuantity} item(s) available`);
      return;
    }

    setPendingAction('cart');
    try {
      const success = await addToCart({
        product: product._id,
        quantity: selectedQuantity,
        variant: selectedVariant?._id,
      });
      if (success) {
        pixel.addToCart({
          content_ids: [product._id],
          content_type: "product",
          content_name: product.name,
          value: displayPrice,
          currency: "BDT",
        });
      }
    } finally {
      setPendingAction(null);
    }
  };

  const handleBuyNow = async () => {
    if (product.type === 'VARIABLE' && !selectedVariant) {
      toast.error('Please select an available variant');
      return;
    }

    if (!isInStock || selectedQuantity > stockQuantity) {
      toast.error(`Only ${stockQuantity} item(s) available`);
      return;
    }

    setPendingAction('checkout');
    router.push(
      getBuyNowCheckoutUrl({
        product: product._id,
        quantity: selectedQuantity,
        variant: selectedVariant?._id,
      }),
      { scroll: true }
    );
  };

  const handleWishlistToggle = async () => {
    if (product.type === 'VARIABLE' && !selectedVariant) {
      toast.error('Please select a variant first');
      return;
    }

    if (!isInStock) {
      toast.error('This item is out of stock');
      return;
    }

    await toggleWishlist({
      product: product._id,
      variant: wishlistVariantId,
    });
  };

  return (
    <main className="min-h-screen bg-[#fcfaf7] text-[#191512]">
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-24 xl:px-12">
        <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-[#756b62]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-primary">Home</Link>
          <ChevronRight className="size-3.5" />
          <Link href={getShopUrl()} className="hover:text-primary">Shop</Link>
          {categoryPath.map((category, index) => (
            <span key={category._id} className="flex items-center gap-2">
              <ChevronRight className="size-3.5" />
              <Link href={getCategoryUrl(categoryPath.slice(0, index + 1))} className="hover:text-primary">
                {category.name}
              </Link>
            </span>
          ))}
          <ChevronRight className="size-3.5" />
          <span className="text-[#191512]">{product.name}</span>
        </nav>

        <section className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-4">
          <div className="order-1 min-w-0 lg:self-start">
            <ProductImageGallery
              images={images}
              productName={product.name}
              discount={discount}
            />
          </div>

          <section className="order-3 min-w-0 space-y-3 lg:order-3 lg:col-start-1">
            <DetailCollapsible title="Description">
              <p className="leading-7 text-[#4d453f]">{product.description}</p>
              {product.meta_keywords?.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {product.meta_keywords.map((keyword) => (
                    <span key={keyword} className="rounded-md bg-[#fcfaf7] px-3 py-1 text-xs font-semibold text-[#756b62]">
                      {keyword}
                    </span>
                  ))}
                </div>
              )}
            </DetailCollapsible>
            {specification.length > 0 && (
              <DetailCollapsible title="Specification">
                <dl className="grid gap-0 text-sm">
                  {specification.map((item, index) => (
                    <div
                      key={`${item.key}-${index}`}
                      className={cn(
                        'flex justify-between gap-4 py-3',
                        index < specification.length - 1 && 'border-b border-[#f0e7de]',
                        index === 0 && 'pt-0',
                        index === specification.length - 1 && 'pb-0'
                      )}
                    >
                      <dt className="min-w-0 break-words text-[#756b62]">{item.key}</dt>
                      <dd className="min-w-0 max-w-[65%] break-words text-right font-semibold text-[#191512]">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </DetailCollapsible>
            )}
            <DetailCollapsible title="Product information">
              <dl className="grid gap-0 text-sm">
                <div className="flex justify-between gap-4 border-b border-[#f0e7de] pb-3">
                  <dt className="text-[#756b62]">Product type</dt>
                  <dd className="font-semibold capitalize">{product.type.toLowerCase()}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#f0e7de] py-3">
                  <dt className="text-[#756b62]">Category</dt>
                  <dd className="font-semibold">{product.category?.name}</dd>
                </div>
                {sku && (
                  <div className="flex justify-between gap-4 border-b border-[#f0e7de] py-3">
                    <dt className="text-[#756b62]">SKU</dt>
                    <dd className="font-semibold">{sku}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-4 pt-3">
                  <dt className="text-[#756b62]">Stock status</dt>
                  <dd className={cn('font-semibold', isInStock ? 'text-emerald-700' : 'text-destructive')}>
                    {isInStock ? 'In stock' : 'Out of stock'}
                  </dd>
                </div>
              </dl>
            </DetailCollapsible>
          </section>

          <aside className="order-2 min-w-0 lg:sticky lg:top-24 lg:order-2 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
            <div className="rounded-lg border border-[#eadfd4] bg-white p-4 shadow-[0_18px_50px_rgba(63,45,31,0.08)] sm:p-6">
              <div className="mb-4 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="mb-2 text-sm font-medium text-primary">{product.category?.name}</p>
                  <h1 className="text-2xl font-bold tracking-tight text-[#191512] sm:text-4xl">{product.name}</h1>
                </div>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="rounded-full"
                  aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                  onClick={handleWishlistToggle}
                >
                  <Heart className={cn("size-5", wishlisted && "fill-primary text-primary")} />
                </Button>
              </div>


              <div className="mb-3 flex flex-wrap items-end gap-3 border-b border-[#eadfd4] pb-4">
                <span className="text-2xl font-bold text-primary sm:text-3xl">{formatCurrency(displayPrice)}</span>
                {compareAtPrice && compareAtPrice > displayPrice && (
                  <span className="pb-1 text-base text-[#8e8378] line-through">{formatCurrency(compareAtPrice)}</span>
                )}
                {discount > 0 && (
                  <span className="mb-1 rounded-md bg-[#c2412d]/10 px-2.5 py-1 text-xs font-bold uppercase text-[#c2412d]">
                    {discount}% off
                  </span>
                )}
              </div>

              {product.type === 'VARIABLE' && optionGroups.length > 0 && (
                <div className="space-y-4 pt-4">
                  {optionGroups.map((group) => (
                    <div key={group.name}>
                      <div className="mb-2">
                        <p className="text-sm font-semibold">Choose {group.name.toLowerCase()}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {group.values.map((value) => {
                          const isSelected = selection[group.name] === value;
                          return (
                            <button
                              key={`${group.name}-${value}`}
                              type="button"
                              onClick={() => updateOption(group.name, value)}
                              className={cn(
                                'min-w-14 rounded-lg border px-3 py-2 text-sm font-medium transition sm:min-w-16 sm:px-4',
                                isSelected
                                  ? 'border-primary bg-primary/10 text-primary ring-2 ring-primary/10'
                                  : 'border-[#eadfd4] bg-white text-[#4d453f] hover:border-primary/60'
                              )}
                            >
                              {value}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-4 border-t border-[#eadfd4] pt-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold">Quantity</p>
                    <p className={cn('text-xs font-medium', isInStock ? 'text-emerald-700' : 'text-destructive')}>
                      {isInStock ? `${stockQuantity} available` : 'Currently unavailable'}
                    </p>
                  </div>
                  <div className="grid h-11 shrink-0 grid-cols-3 overflow-hidden rounded-lg border border-[#eadfd4] bg-white">
                    <button type="button" onClick={() => handleQuantityChange('decrease')} className="grid w-11 place-items-center hover:bg-[#fcfaf7]" aria-label="Decrease quantity">
                      <Minus className="size-4" />
                    </button>
                    <span className="grid min-w-12 place-items-center border-x border-[#eadfd4] text-sm font-semibold">{selectedQuantity}</span>
                    <button type="button" onClick={() => handleQuantityChange('increase')} disabled={!isInStock || selectedQuantity >= stockQuantity} className="grid w-11 place-items-center hover:bg-[#fcfaf7] disabled:cursor-not-allowed disabled:opacity-50" aria-label="Increase quantity">
                      <Plus className="size-4" />
                    </button>
                  </div>
                </div>

                <div className="mb-3 rounded-lg border border-[#eadfd4] bg-[#fcfaf7] p-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-sm font-medium text-[#756b62]">
                      {formatCurrency(displayPrice)} x {selectedQuantity}
                    </span>
                    <span className="text-xl font-bold text-primary sm:text-2xl">{formatCurrency(subtotal)}</span>
                  </div>
                </div>

                <div className="grid gap-2 sm:grid-cols-2">
                  <Button
                    type="button"
                    variant="secondary"
                    size="lg"
                    onClick={handleAddToCart}
                    disabled={!isInStock || pendingAction !== null || (product.type === 'VARIABLE' && !selectedVariant)}
                    className="w-full"
                  >
                    {pendingAction === 'cart' ? <Loader2 className="size-5 animate-spin" /> : <ShoppingBag className="size-5" />}
                    Add to Cart
                  </Button>
                  <Button
                    type="button"
                    size="lg"
                    onClick={handleOrderOnWhatsApp}
                    disabled={!isInStock || (product.type === 'VARIABLE' && !selectedVariant)}
                    className="w-full border-none text-white hover:brightness-110"
                    style={{ backgroundColor: '#1da853' }}
                  >
                    <svg viewBox="0 0 24 24" fill="none" className="size-5 shrink-0" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" fill="currentColor" />
                    </svg>
                    Order on WhatsApp
                  </Button>
                </div>
                <style>{`
                  @keyframes seesaw-shake {
                    0%, 100% { transform: scale(1) rotate(0deg); }
                    5% { transform: scale(1.02) rotate(1deg); }
                    10% { transform: scale(1.02) rotate(-1deg); }
                    15% { transform: scale(1.02) rotate(1deg); }
                    20% { transform: scale(1.02) rotate(-1deg); }
                    25% { transform: scale(1) rotate(0deg); }
                  }
                  .btn-buy-now {
                    animation: seesaw-shake 3s infinite ease-in-out;
                    box-shadow: 0 4px 14px rgba(194, 65, 45, 0.15);
                    transform-origin: center;
                  }
                  .btn-buy-now:hover {
                    animation: none;
                    box-shadow: 0 6px 20px rgba(194, 65, 45, 0.25);
                  }
                `}</style>
                <Button
                  type="button"
                  size="lg"
                  onClick={handleBuyNow}
                  disabled={!isInStock || pendingAction !== null || (product.type === 'VARIABLE' && !selectedVariant)}
                  className="mt-2 w-full btn-buy-now transition-all duration-300"
                >
                  {pendingAction === 'checkout' ? <Loader2 className="size-5 animate-spin" /> : <Zap className="size-5" />}
                  Buy Now
                </Button>

                <div className="mt-3 grid gap-2 rounded-lg border border-[#eadfd4] bg-[#fcfaf7] p-3 text-sm text-[#4d453f]">
                  <div className="flex items-center gap-3">
                    <Truck className="size-4 text-primary" />
                    <span>Delivery estimated in 2-5 business days</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <WalletCards className="size-4 text-primary" />
                    <span>Cash on delivery and secure payment options</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
