import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaShoppingCart, FaLeaf, FaCertificate, FaFileDownload } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import productData from './localProductData';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { addToCart, localAddToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('250g');
  const [quantity, setQuantity] = useState(1);

  // Track if this is a local product
  const [isLocalProduct, setIsLocalProduct] = useState(false);
  useEffect(() => {
    // Try to get local product first
    const localIdx = parseInt(id, 10);
    if (!isNaN(localIdx) && productData[localIdx]) {
      setProduct({
        ...productData[localIdx],
        id: id, // for local cart
        // Add fallback fields for compatibility with UI
        type: 'Organic Honey',
        features: [
          '100% pure and natural',
          'No added sugar or preservatives',
          'Sustainably sourced',
        ],
        benefits: [
          'Boosts immunity',
          'Rich in antioxidants',
          'Supports digestion',
        ],
        origin: 'India',
        harvestInfo: 'Harvested fresh this season',
        certification: 'Certified Organic',
        stock: 50,
        price: {
          '250g': parseInt((productData[localIdx].price||'₹299').replace(/[^0-9]/g, '')),
          '500g': parseInt((productData[localIdx].price||'₹299').replace(/[^0-9]/g, '')) * 2,
          '1kg': parseInt((productData[localIdx].price||'₹299').replace(/[^0-9]/g, '')) * 4,
        },
      });
      setIsLocalProduct(true);
      setLoading(false);
    } else {
      setIsLocalProduct(false);
      fetchProduct();
    }
    // eslint-disable-next-line
  }, [id]);

  const fetchProduct = async () => {
    try {
      const { data } = await axios.get(`/api/products/${id}`);
      setProduct(data);
    } catch (error) {
      console.error('Error fetching product:', error);
      toast.error('Failed to load product');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (isLocalProduct) {
      // No login required for local products
      if (product.stock < quantity) {
        toast.error('Insufficient stock');
        return;
      }
      localAddToCart(product, quantity, selectedSize);
      toast.success('Item added to cart!');
      navigate('/cart');
      return;
    }
    // Backend product: require login
    if (!isAuthenticated()) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }
    if (product.stock < quantity) {
      toast.error('Insufficient stock');
      return;
    }
    const productId = product._id || id;
    const success = await addToCart(productId, quantity, selectedSize);
    if (success) {
      toast.success('Item added to cart!');
      navigate('/cart');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-honey-500"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold">Product not found</h2>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid md:grid-cols-2 gap-12">
        {/* Product Image */}
        <div>
          <img
            src={product.image || 'https://images.unsplash.com/photo-1587049352846-4a222e784720?w=600'}
            alt={product.name}
            className="w-full rounded-lg shadow-lg"
          />
        </div>

        {/* Product Info */}
        <div>
          <span className="bg-honey-100 text-honey-700 text-sm font-semibold px-3 py-1 rounded-full">
            {product.type}
          </span>
          <h1 className="text-4xl font-bold mt-4 mb-4">{product.name}</h1>
          <p className="text-gray-700 text-lg mb-6">{product.description}</p>

          {/* Features */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Key Features:</h3>
            <ul className="space-y-1">
              {product.features?.map((feature, index) => (
                <li key={index} className="flex items-center space-x-2 text-gray-700">
                  <FaLeaf className="text-organic-500" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Benefits */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Health Benefits:</h3>
            <ul className="grid grid-cols-2 gap-2">
              {product.benefits?.map((benefit, index) => (
                <li key={index} className="text-sm text-gray-700">✓ {benefit}</li>
              ))}
            </ul>
          </div>

          {/* Origin & Harvest */}
          <div className="bg-organic-50 p-4 rounded-lg mb-6">
            <p className="text-sm mb-2">
              <strong>Origin:</strong> {product.origin}
            </p>
            <p className="text-sm mb-2">
              <strong>Harvest Info:</strong> {product.harvestInfo}
            </p>
            <p className="text-sm flex items-center space-x-2">
              <FaCertificate className="text-organic-600" />
              <strong>{product.certification}</strong>
            </p>
          </div>

          {/* Size Selection */}
          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">Select Size:</label>
            <div className="grid grid-cols-3 gap-4">
              {['250g', '500g', '1kg'].map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`p-3 border-2 rounded-lg transition ${
                    selectedSize === size
                      ? 'border-honey-500 bg-honey-50'
                      : 'border-gray-300 hover:border-honey-300'
                  }`}
                >
                  <div className="font-semibold">{size}</div>
                  <div className="text-honey-600 font-bold">₹{product.price[size]}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">Quantity:</label>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-100"
              >
                -
              </button>
              <span className="text-xl font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-100"
              >
                +
              </button>
              <span className="text-sm text-gray-500">({product.stock} available)</span>
            </div>
          </div>

          {/* Price & Add to Cart */}
          <div className="border-t pt-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-sm text-gray-500">Total Price</span>
                <p className="text-3xl font-bold text-honey-600">
                  ₹{product.price[selectedSize] * quantity}
                </p>
              </div>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`w-full flex items-center justify-center space-x-2 py-3 rounded-lg font-semibold transition ${
                product.stock === 0
                  ? 'bg-gray-300 cursor-not-allowed'
                  : 'btn-primary'
              }`}
            >
              <FaShoppingCart />
              <span>{product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}</span>
            </button>
          </div>

          {/* Lab Report */}
          {product.labReportUrl && (
            <div className="mt-4">
              <a
                href={product.labReportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-honey-600 hover:text-honey-700"
              >
                <FaFileDownload />
                <span>Download Lab Test Report</span>
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Purity Guarantee */}
      <div className="mt-12 bg-gradient-to-r from-honey-50 to-organic-50 p-8 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">Our Purity Guarantee</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h3 className="font-semibold mb-2">No Adulteration</h3>
            <p className="text-sm text-gray-700">
              100% pure honey with no added sugar, syrups, or artificial ingredients.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Lab Tested</h3>
            <p className="text-sm text-gray-700">
              Every batch undergoes rigorous testing for purity and quality standards.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Certified Organic</h3>
            <p className="text-sm text-gray-700">
              Sourced from certified organic farms following sustainable practices.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
