"use client";
import React, { useState, createContext, useContext, ReactNode } from "react";

export type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  category: string;
  description: string;
  ingredients: string;
  preparation: string;
  rating: number;
  reviews: number;
  image: string;
  details: string;
};

type CartContextType = {
  cartItems: CartItem[];
  addToCart: (dish: any) => void;
  updateQuantity: (id: number, amount: number) => void;
  removeItem: (id: number) => void;
  getTotalPrice: () => number;
  getItemCount: () => number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const parsePrice = (price: any): number => {
    if (typeof price === "string") {
      return parseFloat(price.replace(/[$,]/g, "")) || 0;
    }
    return Number(price) || 0;
  };

  const addToCart = (dish: any) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === dish.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === dish.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { ...dish, price: parsePrice(dish.price), quantity: 1 }];
      }
    });
  };

  const updateQuantity = (id: number, amount: number) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + amount) }
          : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + Number(item.price) * item.quantity, 0);
  };

  const getItemCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      updateQuantity,
      removeItem,
      getTotalPrice,
      getItemCount
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};