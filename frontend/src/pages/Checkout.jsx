import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    phone: '',
    paymentMethod: 'cod'
  });
  // Support for guest/local cart
  let displayCart = cart;
  if (!cart.items || cart.items.length === 0) {
    const localCart = JSON.parse(localStorage.getItem('localCart') || '{"items":[],"totalAmount":0}');
    if (localCart.items && localCart.items.length > 0) {
      displayCart = localCart;
    }
  }

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!displayCart.items || displayCart.items.length === 0) {
      toast.error('Your cart is empty');
      navigate('/cart');
      return;
    }

    setLoading(true);

    try {
      // For demo/local orders, save to localStorage and clear cart
      if (!cart.items || cart.items.length === 0) {
        const localCart = JSON.parse(localStorage.getItem('localCart') || '{"items":[],"totalAmount":0}');
        const localOrders = JSON.parse(localStorage.getItem('localOrders') || '[]');
        const newOrder = {
          _id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          items: localCart.items,
          totalAmount: localCart.totalAmount,
          paymentMethod: formData.paymentMethod,
          shippingAddress: {
            fullName: formData.fullName,
            address: formData.address,
            city: formData.city,
            state: formData.state,
            pincode: formData.pincode,
            phone: formData.phone
          },
          status: 'confirmed',
          paymentStatus: formData.paymentMethod === 'cod' ? 'pending' : 'paid',
        };
        localOrders.unshift(newOrder);
        localStorage.setItem('localOrders', JSON.stringify(localOrders));
        toast.success('Order placed successfully!');
        localStorage.removeItem('localCart');
        // Redirect to orders page
        window.location.href = '/orders';
        return;
      }
      // For backend orders
      const orderData = {
        shippingAddress: {
          fullName: formData.fullName,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          pincode: formData.pincode,
          phone: formData.phone
        },
        paymentMethod: formData.paymentMethod
      };

      const { data } = await axios.post('/api/orders', orderData);
      toast.success('Order placed successfully!');
      await clearCart();
      navigate(`/order/${data._id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (!displayCart.items || displayCart.items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Your Cart is Empty</h2>
        <button onClick={() => navigate('/products')} className="btn-primary">
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2">
          <form onSubmit={onSubmit} className="card p-6 space-y-6">
            <h2 className="text-xl font-bold">Shipping Information</h2>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name *
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={onChange}
                required
                className="input-field"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={onChange}
                required
                className="input-field"
                placeholder="+91 1234567890"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Address *
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={onChange}
                required
                rows="3"
                className="input-field"
                placeholder="House No., Street, Area"
              ></textarea>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  City *
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={onChange}
                  required
                  className="input-field"
                  placeholder="Mumbai"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  State *
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={onChange}
                  required
                  className="input-field"
                  placeholder="Maharashtra"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Pincode *
              </label>
              <input
                type="text"
                name="pincode"
                value={formData.pincode}
                onChange={onChange}
                required
                pattern="[0-9]{6}"
                className="input-field"
                placeholder="400001"
              />
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">Payment Method</h3>
              <div className="space-y-2">
                <label className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={onChange}
                    className="w-4 h-4 text-honey-600"
                  />
                  <span className="flex-1">Cash on Delivery</span>
                  <span className="text-sm text-gray-500">Pay when you receive</span>
                </label>
                <label className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="online"
                    checked={formData.paymentMethod === 'online'}
                    onChange={onChange}
                    className="w-4 h-4 text-honey-600"
                  />
                  <span className="flex-1">Online Payment</span>
                  <span className="text-sm text-gray-500">Pay now (Coming soon)</span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || formData.paymentMethod === 'online'}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-20">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            
            <div className="space-y-3 mb-6">
              {displayCart.items?.map((item, idx) => (
                <div key={item._id || item.id || idx} className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    {item.product?.name || item.name} ({item.size}) x {item.quantity}
                  </span>
                  <span className="font-semibold">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">₹{displayCart.totalAmount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-semibold text-organic-600">Free</span>
              </div>
              <div className="border-t pt-2 flex justify-between">
                <span className="text-lg font-bold">Total</span>
                <span className="text-2xl font-bold text-honey-600">₹{displayCart.totalAmount}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
