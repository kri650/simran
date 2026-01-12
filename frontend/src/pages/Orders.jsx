
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaBox, FaEye } from 'react-icons/fa';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Try backend orders first
    fetchOrders();
    // Also check for local orders for guest users
    const localOrders = JSON.parse(localStorage.getItem('localOrders') || '[]');
    if (localOrders.length > 0) {
      setOrders(localOrders);
      setLoading(false);
    }
    // eslint-disable-next-line
  }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get('/api/orders/myorders');
      if (data && data.length > 0) {
        setOrders(data);
      }
    } catch (error) {
      // ignore for guest
    } finally {
      setLoading(false);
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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center py-16">
          <FaBox className="text-6xl text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-600 mb-4">No Orders Yet</h2>
          <p className="text-gray-500 mb-8">Start shopping to see your orders here!</p>
          {/* Hide Browse Products button if local orders exist */}
          {orders.length === 0 && (
            <Link to="/products" className="btn-primary">
              Browse Products
            </Link>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="card p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-500">Order ID: {order._id}</p>
                  <p className="text-sm text-gray-500">
                    Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
                <div className="flex items-center space-x-4 mt-4 md:mt-0">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                  <Link
                    to={`/order/${order._id}`}
                    className="flex items-center space-x-2 text-honey-600 hover:text-honey-700 font-semibold"
                  >
                    <FaEye />
                    <span>View Details</span>
                  </Link>
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold mb-2">Items ({order.items?.length})</h3>
                    <div className="space-y-2">
                      {order.items?.slice(0, 3).map((item, idx) => (
                        <p key={item._id || idx} className="text-sm text-gray-600">
                          {item.productName || item.name} ({item.size}) x {item.quantity}
                        </p>
                      ))}
                      {order.items?.length > 3 && (
                        <p className="text-sm text-gray-500">+{order.items.length - 3} more items</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600 mb-1">Total Amount</p>
                    <p className="text-2xl font-bold text-honey-600">₹{order.totalAmount}</p>
                    <p className="text-sm text-gray-500 mt-2">
                      Payment: {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
