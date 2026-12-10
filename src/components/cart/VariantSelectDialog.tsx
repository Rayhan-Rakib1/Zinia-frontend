'use client';

import { useState } from 'react';
import { Product } from '@/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { formatCurrency, calculateDiscountPercentage } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface VariantSelectDialogProps {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddToCart: (variantId: string) => Promise<boolean | void>;
  actionLabel?: string;
  loadingLabel?: string;
  title?: string;
  description?: string;
}

export function VariantSelectDialog({
  product,
  open,
  onOpenChange,
  onAddToCart,
  actionLabel = 'Add to Cart',
  loadingLabel = 'Adding...',
  title = 'Select Variant',
  description,
}: VariantSelectDialogProps) {
  const [selectedVariant, setSelectedVariant] = useState<string>('');
  const [isAdding, setIsAdding] = useState(false);

  const activeVariants = product.variants?.filter((v) => v.is_active) || [];

  const selectedVariantData = activeVariants.find((v) => v._id === selectedVariant);
  const discount = calculateDiscountPercentage(
    selectedVariantData?.compare_at_price || 0,
    selectedVariantData?.price || 0
  );

  const handleAddToCart = async () => {
    if (!selectedVariant) return;

    setIsAdding(true);
    try {
      const wasAdded = await onAddToCart(selectedVariant);
      if (wasAdded !== false) {
        onOpenChange(false);
        setSelectedVariant('');
      }
    } catch (error) {
      console.error('Failed to add to cart:', error);
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[85vh] flex flex-col">
        <DialogHeader className="flex-shrink-0">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            {description || `Choose a variant for ${product.name}`}
          </DialogDescription>
        </DialogHeader>

        {/* Scrollable variant list */}
        <div className="flex-1 overflow-y-auto -mx-4 px-4 min-h-0">
          <RadioGroup value={selectedVariant} onValueChange={setSelectedVariant}>
            <div className="space-y-3 py-2">
              {activeVariants.map((variant) => {
                const variantDiscount = calculateDiscountPercentage(
                  variant.compare_at_price || 0,
                  variant.price
                );

                return (
                  <div
                    key={variant._id}
                    className={`flex items-start space-x-3 border rounded-lg p-4 transition-colors hover:bg-muted/50 ${
                      selectedVariant === variant._id
                        ? 'border-primary bg-primary/5'
                        : 'border-border'
                    }`}
                  >
                    <RadioGroupItem value={variant._id} id={variant._id} className="mt-1" />
                    <div className="flex-1 cursor-pointer" onClick={() => setSelectedVariant(variant._id)}>
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <p className="font-medium">
                            {variant.variant && variant.variant.map((v) => v.value).join(' / ')}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            SKU: {variant.sku}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Stock: {variant.stock_quantity} available
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-primary">
                            {formatCurrency(variant.price)}
                          </p>
                          {variant.compare_at_price &&
                            variant.compare_at_price > variant.price && (
                              <>
                                <p className="text-sm text-muted-foreground line-through">
                                  {formatCurrency(variant.compare_at_price)}
                                </p>
                                {variantDiscount > 0 && (
                                  <p className="text-xs text-accent font-semibold">
                                    Save {variantDiscount}%
                                  </p>
                                )}
                              </>
                            )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </RadioGroup>
        </div>

        {/* Selected Variant Summary */}
        {selectedVariantData && (
          <div className="border-t pt-4 flex-shrink-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Selected Variant:</p>
                <p className="font-medium">
                  {selectedVariantData.variant && selectedVariantData.variant.map((v) => v.value).join(' / ')}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Price:</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-lg font-bold text-primary">
                    {formatCurrency(selectedVariantData.price)}
                  </p>
                  {selectedVariantData.compare_at_price &&
                    selectedVariantData.compare_at_price >
                      selectedVariantData.price && (
                      <>
                        <p className="text-sm text-muted-foreground line-through">
                          {formatCurrency(selectedVariantData.compare_at_price)}
                        </p>
                        {discount > 0 && (
                          <p className="text-sm text-accent font-semibold">
                            Save {discount}%
                          </p>
                        )}
                      </>
                    )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end gap-3 flex-shrink-0 pt-4">
          <button
            type="button"
            className="px-4 py-2 border border-input bg-background hover:bg-accent hover:text-accent-foreground rounded-md text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={() => onOpenChange(false)}
            disabled={isAdding}
          >
            Cancel
          </button>
          <button
            type="button"
            className="px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            onClick={handleAddToCart}
            disabled={!selectedVariant || isAdding}
          >
            {isAdding && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isAdding ? loadingLabel : actionLabel}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
