import React, { createContext, useState, useEffect } from 'react';
import { initialProducts } from '../data';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('wholesale_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('wholesale_products');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('wholesale_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [cart, setCart] = useState({});

  useEffect(() => {
    if (user) localStorage.setItem('wholesale_user', JSON.stringify(user));
    else localStorage.removeItem('wholesale_user');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('wholesale_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('wholesale_orders', JSON.stringify(orders));
  }, [orders]);

  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);

  const addProduct = (product) => {
    setProducts([...products, { ...product, id: Date.now() }]);
  };

  const updateCart = (shopName, productId, change) => {
    setCart(prev => {
      const shopCart = prev[shopName] || {};
      const currentQty = shopCart[productId] || 0;
      const newQty = currentQty + change;
      
      const newShopCart = { ...shopCart };
      if (newQty <= 0) {
        delete newShopCart[productId];
      } else {
        newShopCart[productId] = newQty;
      }
      
      return { ...prev, [shopName]: newShopCart };
    });
  };

  const placeOrder = (shopName, totalAmount, orderItems) => {
    const newOrder = {
      id: Date.now(),
      shopName,
      totalAmount,
      date: new Date().toISOString(),
      items: orderItems
    };
    setOrders([newOrder, ...orders]);
    
    setCart(prev => {
      const newCart = { ...prev };
      delete newCart[shopName];
      return newCart;
    });
  };

  return (
    <AppContext.Provider value={{
      user, login, logout,
      products, addProduct,
      orders, placeOrder,
      cart, updateCart
    }}>
      {children}
    </AppContext.Provider>
  );
};
