"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useAuth } from "./AuthContext";
import { cartService, Cart, CartItem } from "@/lib/services/cart";

interface CartContextType {
  cart: Cart | null;
  items: CartItem[];
  loading: boolean;
  addItem: (variantId: number, quantity: number, maxStock?: number) => Promise<void>;
  updateItem: (itemId: number, quantity: number) => Promise<void>;
  removeItem: (itemId: number) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
  totalItems: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(false);

  const refreshCart = useCallback(async () => {
    if (!user) {
      setCart(null);
      return;
    }

    try {
      setLoading(true);
      const data = await cartService.getCart();
      setCart(data);
    } catch (error) {
      console.error("Error loading cart:", error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addItem = async (variantId: number, quantity: number = 1, maxStock?: number) => {
    try {
      await cartService.addItem(variantId, quantity, maxStock);
      await refreshCart();
    } catch (error) {
      console.error("Error adding item:", error);
      throw error;
    }
  };

  const updateItem = async (itemId: number, quantity: number) => {
    try {
      await cartService.updateItem(itemId, quantity);
      await refreshCart();
    } catch (error) {
      console.error("Error updating item:", error);
      throw error;
    }
  };

  const removeItem = async (itemId: number) => {
    try {
      await cartService.removeItem(itemId);
      await refreshCart();
    } catch (error) {
      console.error("Error removing item:", error);
      throw error;
    }
  };

  const clearCart = async () => {
    try {
      await cartService.clearCart();
      await refreshCart();
    } catch (error) {
      console.error("Error clearing cart:", error);
      throw error;
    }
  };

  const totalItems = cart?.items.reduce((sum, item) => sum + item.quantity, 0) || 0;

  return (
    <CartContext.Provider
      value={{
        cart,
        items: cart?.items || [],
        loading,
        addItem,
        updateItem,
        removeItem,
        clearCart,
        refreshCart,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
