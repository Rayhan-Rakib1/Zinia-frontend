import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';
import { Loader2, ShoppingBasket } from 'lucide-react';
import Link from 'next/link';

interface ProductCardInfoProps {
  categoryLabel?: string;
  productName: string;
  productUrl: string;
  displayPrice?: number;
  displayComparePrice?: number;
  discount: number;
  isAddingToCart: boolean;
  isInStock: boolean;
  onCartClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

export function ProductCardInfo({
  categoryLabel,
  productName,
  productUrl,
  displayPrice,
  displayComparePrice,
  discount,
  isAddingToCart,
  isInStock,
  onCartClick,
}: ProductCardInfoProps) {
  return (
    <div className="flex flex-1 flex-col border-t border-border bg-card p-2 sm:p-3">
      <div className="mb-2 min-w-0 flex-1">
        <p className="mb-0.5 truncate text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          {categoryLabel || 'Uncategorized'}
        </p>
        <h3 className="mb-1.5 line-clamp-2 min-h-8 text-sm font-semibold tracking-tight text-foreground">
          <Link href={productUrl} className="relative z-30 hover:text-primary" onClick={(event) => event.stopPropagation()}>
            {productName}
          </Link>
        </h3>
        <ProductCardPrice
          displayPrice={displayPrice}
          displayComparePrice={displayComparePrice}
          discount={discount}
        />
      </div>

      <Button
        variant="outline"
        className="relative z-30 h-8 w-full gap-1.5 px-2 text-xs font-semibold sm:h-10 sm:text-sm"
        onClick={onCartClick}
        disabled={!isInStock || isAddingToCart}
      >
        <CartButtonLabel isAddingToCart={isAddingToCart} isInStock={isInStock} />
      </Button>
    </div>
  );
}

interface ProductCardPriceProps {
  displayPrice?: number;
  displayComparePrice?: number;
  discount: number;
}

function ProductCardPrice({ displayPrice, displayComparePrice, discount }: ProductCardPriceProps) {
  return (
    <div className="flex min-w-0 flex-wrap items-baseline gap-x-1.5 gap-y-0.5 sm:gap-x-2">
      {displayPrice && (
        <span className="shrink-0 text-base font-bold text-foreground sm:text-lg">
          {formatCurrency(displayPrice)}
        </span>
      )}
      {displayComparePrice && displayComparePrice > (displayPrice || 0) && (
        <span className="shrink-0 whitespace-nowrap text-[11px] text-muted-foreground line-through sm:text-sm">
          {formatCurrency(displayComparePrice)}
        </span>
      )}
      {discount > 0 && (
        <span className="inline-flex shrink-0 items-center gap-1.5 text-[9px] font-semibold uppercase text-[#b08a6a] sm:gap-2 sm:text-[11px]">
          <span className="h-3 w-px shrink-0 bg-border" aria-hidden="true" />
          <span className="whitespace-nowrap">{discount}% OFF</span>
        </span>
      )}
    </div>
  );
}

function CartButtonLabel({ isAddingToCart, isInStock }: { isAddingToCart: boolean; isInStock: boolean }) {
  if (isAddingToCart) {
    return (
      <>
        <Loader2 className="mr-1 size-4.5 animate-spin" />
        Adding...
      </>
    );
  }

  if (!isInStock) return 'Out of Stock';

  return (
    <>
      <ShoppingBasket className="size-4.5 shrink-0" />
      Add To Cart
    </>
  );
}
