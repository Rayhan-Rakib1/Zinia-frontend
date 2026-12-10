'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { toast } from 'sonner';
import { Cart, AddToCartInput, UpdateQuantityInput, RemoveFromCartInput } from '@/types/api/cart.types';
import {
  addToCartAction,
  getCartAction,
  updateQuantityAction,
  removeFromCartAction,
} from '@/actions/cart';

interface CartContextType {
  cart: Cart | null;
  isLoading: boolean;
  isOpen: boolean;
  totalItems: number;
  totalPrice: number;
  setIsOpen: (open: boolean) => void;
  fetchCart: () => Promise<void>;
  addToCart: (input: AddToCartInput, options?: { openDrawer?: boolean }) => Promise<boolean>;
  updateQuantity: (input: UpdateQuantityInput) => Promise<boolean>;
  removeFromCart: (input: RemoveFromCartInput) => Promise<boolean>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const totalItems = cart?.total_items || 0;
  const totalPrice = cart?.total_price || 0;

  const fetchCart = useCallback(async () => {
    setIsLoading(true);
    try {
      const result = await getCartAction();
      if (result.success) {
        setCart(result.data);
      }
    } catch (error) {
      console.error('Failed to fetch cart:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const addToCart = useCallback(async (input: AddToCartInput, options?: { openDrawer?: boolean }) => {
    setIsLoading(true);
    try {
      const result = await addToCartAction(input);
      if (result.success) {
        setCart(result.data);
        toast.success('Product Added To Cart');
        if (options?.openDrawer !== false) {
          setIsOpen(true);
        }
        return true;
      } else {
        toast.error(result.error);
        console.error('Failed to add to cart:', result.error);
        return false;
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to add product to cart');
      console.error('Failed to add to cart:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateQuantity = useCallback(async (input: UpdateQuantityInput) => {
    setIsLoading(true);
    try {
      const result = await updateQuantityAction(input);
      if (result.success) {
        setCart(result.data);
        return true;
      } else {
        toast.error(result.error);
        console.error('Failed to update quantity:', result.error);
        return false;
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to update cart');
      console.error('Failed to update quantity:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const removeFromCart = useCallback(async (input: RemoveFromCartInput) => {
    setIsLoading(true);
    try {
      const result = await removeFromCartAction(input);
      if (result.success) {
        setCart(result.data);
        return true;
      } else {
        toast.error(result.error);
        console.error('Failed to remove from cart:', result.error);
        return false;
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to remove item from cart');
      console.error('Failed to remove from cart:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch cart on mount
  useEffect(() => {
    const timeout = window.setTimeout(() => {
      void fetchCart();
    }, 0);

    return () => window.clearTimeout(timeout);
  }, [fetchCart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        isLoading,
        isOpen,
        totalItems,
        totalPrice,
        setIsOpen,
        fetchCart,
        addToCart,
        updateQuantity,
        removeFromCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
