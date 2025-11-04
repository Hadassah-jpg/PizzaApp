import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Pizza } from '../data/mockData';

interface CartContextType {
  cart: Pizza[];
  addToCart: (pizza: Pizza) => void;
  removeFromCart: (pizzaId: string) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Pizza[]>([]);

  const addToCart = (pizza: Pizza) => {
    setCart([...cart, pizza]);
  };

  const removeFromCart = (pizzaId: string) => {
    setCart(cart.filter(p => p.id !== pizzaId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const getTotalPrice = () => {
    return cart.reduce((total, pizza) => total + pizza.totalPrice, 0);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, getTotalPrice }}>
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
