'use client';

import { Toaster } from 'sonner';
import { CartProvider } from '@/contexts/CartContext';
import { WishlistProvider } from '@/contexts/WishlistContext';
import { WishlistDrawer } from '@/components/wishlist';

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <CartProvider>
            <WishlistProvider>
                {children}
                <WishlistDrawer />
                <Toaster position="top-right" richColors />
            </WishlistProvider>
        </CartProvider>
    );
}
