import React, { createContext, useContext, useState, useEffect } from 'react';
import { getCart, addToCart, removeFromCart } from '../api';

type CartItem = {
  productId: string;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  itemCount: number;
};

type CartContextType = {
  cart: CartState;
  loading: boolean;
  addItem: (productId: string, quantity?: number) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  refreshCart: () => Promise<void>;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartState>({ items: [], itemCount: 0 });
  const [loading, setLoading] = useState(true);

  const refreshCart = async () => {
    try {
      const data = await getCart();
      const items = data.items || [];
      const itemCount = items.reduce((sum: number, item: any) => sum + item.quantity, 0);
      setCart({ items, itemCount });
    } catch (error) {
      console.error('Failed to load cart', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshCart();
  }, []);

  const addItem = async (productId: string, quantity = 1) => {
    setLoading(true);
    try {
      await addToCart(productId, quantity);
      await refreshCart();
    } catch (error) {
      console.error('Failed to add item', error);
      setLoading(false);
    }
  };

  const removeItem = async (productId: string) => {
    setLoading(true);
    try {
      await removeFromCart(productId);
      await refreshCart();
    } catch (error) {
      console.error('Failed to remove item', error);
      setLoading(false);
    }
  };
  
  const clearCart = () => {
    setCart({ items: [], itemCount: 0 });
  };

  return (
    <CartContext.Provider value={{ cart, loading, addItem, removeItem, refreshCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
