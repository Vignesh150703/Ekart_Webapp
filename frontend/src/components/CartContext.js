import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const stored = localStorage.getItem('cart');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, size = 'Small', qty = 1) => {
    setCart((prev) => {
      const found = prev.find(item => item.id === product.id && item.size === size);
      if (found) {
        return prev.map(item => item.id === product.id && item.size === size ? { ...item, qty: item.qty + qty } : item);
      }
      return [...prev, { ...product, size, qty }];
    });
  };

  const updateQty = (productId, size, qty) => {
    setCart((prev) =>
      prev.map(item =>
        item.id === productId && item.size === size ? { ...item, qty } : item
      )
    );
  };

  const removeFromCart = (productId, size) => {
    setCart((prev) => prev.filter(item => !(item.id === productId && item.size === size)));
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQty, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
} 