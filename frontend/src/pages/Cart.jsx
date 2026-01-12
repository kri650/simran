import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaTrash, FaMinus, FaPlus } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, loading, updateCartItem, removeFromCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [displayCart, setDisplayCart] = useState(cart);

  useEffect(() => {
    // Always use the latest local cart if not authenticated
    if (!isAuthenticated()) {
      const updateLocalCart = () => {
        const localCart = JSON.parse(localStorage.getItem('localCart') || '{"items":[],"totalAmount":0}');
        setDisplayCart(localCart);
      };
      updateLocalCart();
      window.addEventListener('storage', updateLocalCart);
      return () => window.removeEventListener('storage', updateLocalCart);
    } else {
      setDisplayCart(cart);
    }
    // eslint-disable-next-line
  }, [cart]);

  // For backend cart
  const handleUpdateQuantity = async (itemId, currentQuantity, change) => {
    const newQuantity = currentQuantity + change;
    if (newQuantity > 0) {
      await updateCartItem(itemId, newQuantity);
    }
  };

  // For local cart
  const handleLocalUpdateQuantity = (item, change) => {
    let localCart = JSON.parse(localStorage.getItem('localCart') || '{"items":[],"totalAmount":0}');
    const idx = localCart.items.findIndex(
      (i) => i.id === item.id && i.size === item.size
    );
    if (idx > -1) {
      localCart.items[idx].quantity += change;
      if (localCart.items[idx].quantity < 1) {
        localCart.items.splice(idx, 1);
      }
      localCart.totalAmount = localCart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
      localStorage.setItem('localCart', JSON.stringify(localCart));
      setDisplayCart({ ...localCart });
    }
  };

  const handleRemoveItem = async (itemId) => {
    if (window.confirm('Remove this item from cart?')) {
      await removeFromCart(itemId);
    }
  };

  const handleLocalRemoveItem = (item) => {
    if (window.confirm('Remove this item from cart?')) {
      let localCart = JSON.parse(localStorage.getItem('localCart') || '{"items":[],"totalAmount":0}');
      localCart.items = localCart.items.filter(
        (i) => !(i.id === item.id && i.size === item.size)
      );
      localCart.totalAmount = localCart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
      localStorage.setItem('localCart', JSON.stringify(localCart));
      setDisplayCart({ ...localCart });
    }
  };

  const handleCheckout = () => {
    if ((displayCart.items && displayCart.items.length > 0)) {
      navigate('/checkout');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-honey-500"></div>
      </div>
    );
  }

  if (!displayCart.items || displayCart.items.length === 0) {
    // Try to read from localStorage again in case of async update
    const localCart = JSON.parse(localStorage.getItem('localCart') || '{"items":[],"totalAmount":0}');
    if (localCart.items && localCart.items.length > 0) {
      setDisplayCart(localCart);
      // Do not show empty message, let render continue
    } else {
      return (
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h2 className="text-3xl font-bold mb-4">Your Cart is Empty</h2>
          <p className="text-gray-600 mb-8">Add some delicious organic honey to your cart!</p>
          <button onClick={() => navigate('/products')} className="btn-primary">
            Browse Products
          </button>
        </div>
      );
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {displayCart.items.map((item, idx) => (
            <div key={item._id || item.id || idx} className="card p-4">
              <div className="flex items-center space-x-4">
                <img
                  src={item.product && item.product.image ? item.product.image : item.image ? item.image : 'https://images.unsplash.com/photo-1587049352846-4a222e784720?w=150'}
                  alt={item.product && item.product.name ? item.product.name : item.name ? item.name : 'Product'}
                  className="w-24 h-24 object-cover rounded"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{item.product && item.product.name ? item.product.name : item.name}</h3>
                  <p className="text-sm text-gray-600">{item.product && item.product.type ? item.product.type : 'Organic Honey'}</p>
                  <p className="text-sm text-honey-600 font-semibold mt-1">
                    Size: {item.size} - ₹{item.price}
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  {isAuthenticated() ? (
                    <>
                      <button
                        onClick={() => handleUpdateQuantity(item._id, item.quantity, -1)}
                        className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100"
                      >
                        <FaMinus className="text-xs" />
                      </button>
                      <span className="font-semibold w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => handleUpdateQuantity(item._id, item.quantity, 1)}
                        className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100"
                      >
                        <FaPlus className="text-xs" />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleLocalUpdateQuantity(item, -1)}
                        className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100"
                      >
                        <FaMinus className="text-xs" />
                      </button>
                      <span className="font-semibold w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => handleLocalUpdateQuantity(item, 1)}
                        className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100"
                      >
                        <FaPlus className="text-xs" />
                      </button>
                    </>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-honey-600">
                    ₹{item.price * item.quantity}
                  </p>
                  {isAuthenticated() ? (
                    <button
                      onClick={() => handleRemoveItem(item._id)}
                      className="text-red-500 hover:text-red-700 mt-2"
                    >
                      <FaTrash />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleLocalRemoveItem(item)}
                      className="text-red-500 hover:text-red-700 mt-2"
                    >
                      <FaTrash />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-20">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">₹{displayCart.totalAmount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-semibold text-organic-600">Free</span>
              </div>
              <div className="border-t pt-3 flex justify-between">
                <span className="text-lg font-bold">Total</span>
                <span className="text-2xl font-bold text-honey-600">₹{displayCart.totalAmount}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full btn-primary"
            >
              Proceed to Checkout
            </button>

            <button
              onClick={() => navigate('/products')}
              className="w-full btn-outline mt-3"
            >
              Continue Shopping
            </button>

            <div className="mt-6 text-sm text-gray-600">
              <p className="flex items-center space-x-2 mb-2">
                <span className="text-organic-500">✓</span>
                <span>Free delivery on all orders</span>
              </p>
              <p className="flex items-center space-x-2 mb-2">
                <span className="text-organic-500">✓</span>
                <span>100% secure checkout</span>
              </p>
              <p className="flex items-center space-x-2">
                <span className="text-organic-500">✓</span>
                <span>Easy returns & refunds</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
