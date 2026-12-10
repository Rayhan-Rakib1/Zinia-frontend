'use client';

import { useCart } from '@/contexts/CartContext';
import { ShoppingBag } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface CartNavbarTriggerProps {
  className?: string;
}

export function CartNavbarTrigger({ className }: CartNavbarTriggerProps) {
  const { totalItems, setIsOpen } = useCart();

  return (
    <button
      className={cn(
        "relative flex min-w-15 flex-col items-center justify-center gap-1 rounded-lg px-2 py-1 outline-none select-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-primary",
        className
      )}
      onClick={() => setIsOpen(true)}
      aria-label={`Shopping cart with ${totalItems} items`}
      type="button"
    >
      <div className="relative">
        <ShoppingBag className="h-5 w-5" />
        {totalItems > 0 && (
          <Badge
            variant="destructive"
            className="absolute -top-2 -right-2 h-4 w-4 rounded-full p-0 text-[10px] flex items-center justify-center"
          >
            {totalItems > 9 ? '9+' : totalItems}
          </Badge>
        )}
      </div>
      <span className="text-xs font-medium">Cart</span>
    </button>
  );
}
