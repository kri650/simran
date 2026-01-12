import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaCheckCircle, FaBox, FaTruck } from 'react-icons/fa';

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      const { data } = await axios.get(`/api/orders/${id}`);
      setOrder(data);
    } catch (error) {
      console.error('Error fetching order:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered':
        return <FaCheckCircle className="text-green-500 text-3xl" />;
      case 'shipped':
        return <FaTruck className="text-blue-500 text-3xl" />;
      default:
        return <FaBox className="text-honey-500 text-3xl" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmed':
        return 'bg-purple-100 text-purple-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-honey-500"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold">Order not found</h2>
        <button onClick={() => navigate('/orders')} className="btn-primary mt-4">
          View My Orders
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Success Message */}
      <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6 mb-8 text-center">
        <FaCheckCircle className="text-green-500 text-5xl mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Placed Successfully!</h1>
        <p className="text-gray-600 mb-4">Thank you for your order. We'll process it shortly.</p>
        <p className="text-sm text-gray-500">Order ID: {order._id}</p>
      </div>

      {/* Order Status */}
      <div className="card p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Order Status</h2>
          <span className={`px-4 py-2 rounded-full font-semibold ${getStatusColor(order.status)}`}>
            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
          </span>
        </div>
        <div className="flex items-center justify-center py-4">
          {getStatusIcon(order.status)}
        </div>
        <p className="text-center text-gray-600">
          {order.status === 'pending' && 'Your order is being processed'}
          {order.status === 'confirmed' && 'Your order has been confirmed'}
          {order.status === 'processing' && 'We are preparing your order'}
          {order.status === 'shipped' && 'Your order is on the way'}
          {order.status === 'delivered' && 'Your order has been delivered'}
        </p>
      </div>

      {/* Order Items */}
      <div className="card p-6 mb-6">
        <h2 className="text-xl font-bold mb-4">Order Items</h2>
        <div className="space-y-4">
          {order.items?.map((item) => (
            <div key={item._id} className="flex items-center space-x-4 pb-4 border-b last:border-b-0">
              <img
                src={item.product?.image || 'https://images.unsplash.com/photo-1587049352846-4a222e784720?w=100'}
                alt={item.productName}
                className="w-20 h-20 object-cover rounded"
              />
              <div className="flex-1">
                <h3 className="font-semibold">{item.productName}</h3>
                <p className="text-sm text-gray-600">Size: {item.size}</p>
                <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-honey-600">₹{item.price * item.quantity}</p>
                <p className="text-sm text-gray-500">₹{item.price} each</p>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t mt-4 pt-4">
          <div className="flex justify-between text-lg font-bold">
            <span>Total Amount</span>
            <span className="text-honey-600">₹{order.totalAmount}</span>
          </div>
        </div>
      </div>

      {/* Shipping Address */}
      <div className="card p-6 mb-6">
        <h2 className="text-xl font-bold mb-4">Shipping Address</h2>
        <div className="text-gray-700">
          <p className="font-semibold">{order.shippingAddress?.fullName}</p>
          <p>{order.shippingAddress?.address}</p>
          <p>
            {order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.pincode}
          </p>
          <p className="mt-2">Phone: {order.shippingAddress?.phone}</p>
        </div>
      </div>

      {/* Payment Info */}
      <div className="card p-6 mb-6">
        <h2 className="text-xl font-bold mb-4">Payment Information</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Payment Method</p>
            <p className="font-semibold">
              {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment'}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Payment Status</p>
            <p className={`font-semibold ${
              order.paymentStatus === 'paid' ? 'text-green-600' : 'text-orange-600'
            }`}>
              {order.paymentStatus.charAt(0).toUpperCase() + order.paymentStatus.slice(1)}
            </p>
          </div>
        </div>
      </div>

      {/* Order Date */}
      <div className="text-center text-gray-600">
        <p>Order placed on {new Date(order.createdAt).toLocaleDateString('en-IN', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })}</p>
      </div>

      <div className="flex justify-center space-x-4 mt-8">
        <button onClick={() => navigate('/orders')} className="btn-primary">
          View All Orders
        </button>
        <button onClick={() => navigate('/products')} className="btn-outline">
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default OrderDetail;
