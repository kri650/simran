import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';
import { toast } from 'react-toastify';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [], totalAmount: 0 });
  const [loading, setLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated()) {
      fetchCart();
    }
    // Do NOT reset cart to empty if not authenticated; local cart is handled in Cart page
  }, [isAuthenticated()]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/api/cart');
      setCart(data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, quantity, size) => {
    try {
      const { data } = await axios.post('/api/cart', {
        productId,
        quantity,
        size
      });
      setCart(data);
      toast.success('Item added to cart!');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add to cart');
      return false;
    }
  };

  const updateCartItem = async (itemId, quantity) => {
    try {
      const { data } = await axios.put(`/api/cart/${itemId}`, { quantity });
      setCart(data);
      toast.success('Cart updated!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update cart');
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      const { data } = await axios.delete(`/api/cart/${itemId}`);
      setCart(data);
      toast.success('Item removed from cart!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to remove item');
    }
  };

  const clearCart = async () => {
    try {
      await axios.delete('/api/cart');
      setCart({ items: [], totalAmount: 0 });
    } catch (error) {
      console.error('Error clearing cart:', error);
    }
  };

  const getCartItemCount = () => {
    return cart.items?.reduce((total, item) => total + item.quantity, 0) || 0;
  };


  // Local add to cart for local-only products (no backend, no auth required)
  const localAddToCart = (product, quantity, size) => {
    // Use localStorage for persistence
    let localCart = JSON.parse(localStorage.getItem('localCart') || '{"items":[],"totalAmount":0}');
    const price = product.price && typeof product.price === 'object' ? product.price[size] : parseInt((product.price||'299').toString().replace(/[^0-9]/g, ''));
    const existingIdx = localCart.items.findIndex(
      (item) => item.id === product.id && item.size === size
    );
    const itemToAdd = {
      id: product.id,
      name: product.name,
      image: product.image,
      size,
      quantity,
      price,
    };
    if (existingIdx > -1) {
      localCart.items[existingIdx].quantity += quantity;
    } else {
      localCart.items.push(itemToAdd);
    }
    localCart.totalAmount = localCart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    localStorage.setItem('localCart', JSON.stringify(localCart));
    console.log('DEBUG localCart after add:', localCart);
    toast.success('Item added to cart!');
    return true;
  };

  const value = {
    cart,
    loading,
    addToCart,
    localAddToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    fetchCart,
    getCartItemCount
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
