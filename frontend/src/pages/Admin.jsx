import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaPlus, FaEdit, FaTrash, FaBox, FaShoppingCart } from 'react-icons/fa';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [productForm, setProductForm] = useState({
    name: '',
    type: 'Forest Honey',
    description: '',
    price: { '250g': '', '500g': '', '1kg': '' },
    origin: '',
    harvestInfo: '',
    certification: 'Organic Certified',
    labReportUrl: '',
    stock: '',
    image: '',
    features: [],
    benefits: []
  });

  useEffect(() => {
    if (activeTab === 'products') {
      fetchProducts();
    } else {
      fetchOrders();
    }
  }, [activeTab]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get('/api/products');
      setProducts(data);
    } catch (error) {
      toast.error('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get('/api/orders');
      setOrders(data);
    } catch (error) {
      toast.error('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const handleProductFormChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('price.')) {
      const size = name.split('.')[1];
      setProductForm({
        ...productForm,
        price: { ...productForm.price, [size]: value }
      });
    } else {
      setProductForm({ ...productForm, [name]: value });
    }
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingProduct) {
        await axios.put(`/api/products/${editingProduct._id}`, productForm);
        toast.success('Product updated successfully');
      } else {
        await axios.post('/api/products', productForm);
        toast.success('Product created successfully');
      }
      setShowProductForm(false);
      setEditingProduct(null);
      resetProductForm();
      fetchProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      type: product.type,
      description: product.description,
      price: product.price,
      origin: product.origin,
      harvestInfo: product.harvestInfo,
      certification: product.certification,
      labReportUrl: product.labReportUrl || '',
      stock: product.stock,
      image: product.image || '',
      features: product.features || [],
      benefits: product.benefits || []
    });
    setShowProductForm(true);
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      await axios.delete(`/api/products/${id}`);
      toast.success('Product deleted successfully');
      fetchProducts();
    } catch (error) {
      toast.error('Failed to delete product');
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await axios.put(`/api/orders/${orderId}/status`, { status: newStatus });
      toast.success('Order status updated');
      fetchOrders();
    } catch (error) {
      toast.error('Failed to update order status');
    }
  };

  const resetProductForm = () => {
    setProductForm({
      name: '',
      type: 'Forest Honey',
      description: '',
      price: { '250g': '', '500g': '', '1kg': '' },
      origin: '',
      harvestInfo: '',
      certification: 'Organic Certified',
      labReportUrl: '',
      stock: '',
      image: '',
      features: [],
      benefits: []
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      {/* Tabs */}
      <div className="flex space-x-4 mb-8 border-b">
        <button
          onClick={() => setActiveTab('products')}
          className={`pb-4 px-4 font-semibold transition ${
            activeTab === 'products'
              ? 'border-b-2 border-honey-500 text-honey-600'
              : 'text-gray-600 hover:text-honey-600'
          }`}
        >
          <FaBox className="inline mr-2" />
          Products
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`pb-4 px-4 font-semibold transition ${
            activeTab === 'orders'
              ? 'border-b-2 border-honey-500 text-honey-600'
              : 'text-gray-600 hover:text-honey-600'
          }`}
        >
          <FaShoppingCart className="inline mr-2" />
          Orders
        </button>
      </div>

      {/* Products Tab */}
      {activeTab === 'products' && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Manage Products</h2>
            <button
              onClick={() => {
                setShowProductForm(true);
                setEditingProduct(null);
                resetProductForm();
              }}
              className="btn-primary"
            >
              <FaPlus className="inline mr-2" />
              Add Product
            </button>
          </div>

          {/* Product Form Modal */}
          {showProductForm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
              <div className="bg-white rounded-lg p-6 max-w-2xl w-full my-8">
                <h3 className="text-xl font-bold mb-4">
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </h3>
                <form onSubmit={handleProductSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Product Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={productForm.name}
                      onChange={handleProductFormChange}
                      required
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Type *</label>
                    <select
                      name="type"
                      value={productForm.type}
                      onChange={handleProductFormChange}
                      required
                      className="input-field"
                    >
                      <option value="Forest Honey">Forest Honey</option>
                      <option value="Raw Honey">Raw Honey</option>
                      <option value="Tulsi Honey">Tulsi Honey</option>
                      <option value="Mustard Honey">Mustard Honey</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Description *</label>
                    <textarea
                      name="description"
                      value={productForm.description}
                      onChange={handleProductFormChange}
                      required
                      rows="3"
                      className="input-field"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Price 250g *</label>
                      <input
                        type="number"
                        name="price.250g"
                        value={productForm.price['250g']}
                        onChange={handleProductFormChange}
                        required
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Price 500g *</label>
                      <input
                        type="number"
                        name="price.500g"
                        value={productForm.price['500g']}
                        onChange={handleProductFormChange}
                        required
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Price 1kg *</label>
                      <input
                        type="number"
                        name="price.1kg"
                        value={productForm.price['1kg']}
                        onChange={handleProductFormChange}
                        required
                        className="input-field"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Origin *</label>
                    <input
                      type="text"
                      name="origin"
                      value={productForm.origin}
                      onChange={handleProductFormChange}
                      required
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Harvest Info *</label>
                    <input
                      type="text"
                      name="harvestInfo"
                      value={productForm.harvestInfo}
                      onChange={handleProductFormChange}
                      required
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Stock *</label>
                    <input
                      type="number"
                      name="stock"
                      value={productForm.stock}
                      onChange={handleProductFormChange}
                      required
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Image URL</label>
                    <input
                      type="text"
                      name="image"
                      value={productForm.image}
                      onChange={handleProductFormChange}
                      className="input-field"
                    />
                  </div>

                  <div className="flex space-x-4">
                    <button type="submit" disabled={loading} className="btn-primary">
                      {loading ? 'Saving...' : editingProduct ? 'Update' : 'Create'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowProductForm(false);
                        setEditingProduct(null);
                        resetProductForm();
                      }}
                      className="btn-outline"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Products List */}
          <div className="space-y-4">
            {products.map((product) => (
              <div key={product._id} className="card p-4 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <img
                    src={product.image || 'https://images.unsplash.com/photo-1587049352846-4a222e784720?w=100'}
                    alt={product.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div>
                    <h3 className="font-bold">{product.name}</h3>
                    <p className="text-sm text-gray-600">{product.type}</p>
                    <p className="text-sm text-honey-600">Stock: {product.stock}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleEditProduct(product)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => handleDeleteProduct(product._id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Manage Orders</h2>
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order._id} className="card p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="font-bold">Order ID: {order._id}</p>
                    <p className="text-sm text-gray-600">
                      Customer: {order.user?.name} ({order.user?.email})
                    </p>
                    <p className="text-sm text-gray-600">
                      Date: {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-honey-600">₹{order.totalAmount}</p>
                    <select
                      value={order.status}
                      onChange={(e) => handleUpdateOrderStatus(order._id, e.target.value)}
                      className="mt-2 px-3 py-1 border rounded"
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>
                <div className="border-t pt-4">
                  <p className="font-semibold mb-2">Items:</p>
                  {order.items?.map((item) => (
                    <p key={item._id} className="text-sm text-gray-600">
                      {item.productName} ({item.size}) x {item.quantity} - ₹{item.price * item.quantity}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
