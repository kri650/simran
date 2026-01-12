import React from "react";
import productData from "./localProductData";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  return (
    <div>
      {/* Unified background section for heading and posters */}
      <div
        className="relative w-full mb-8"
        style={{
          backgroundImage: `url('/src/15.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black bg-opacity-50 z-0"></div>
        {/* Heading */}
        <div className="relative flex items-center justify-center h-56 z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg tracking-wide">Our Products</h1>
        </div>
        {/* Posters/Banners Section */}
        <div className="relative flex flex-col md:flex-row gap-4 justify-center items-stretch px-4 pb-8 z-10">
          <div className="flex-1 bg-white bg-opacity-90 rounded-lg shadow-md border p-6 flex flex-col items-center text-center hover:shadow-xl transition">
            <img src="/src/12.jpg" alt="Pure Honey" className="h-24 mb-2 rounded" />
            <h2 className="text-xl font-bold mb-1 text-yellow-800">100% Pure Natural Honey</h2>
            <p className="text-gray-600 text-sm">No additives, no heating, just pure organic honey from the best sources.</p>
          </div>
          <div className="flex-1 bg-white bg-opacity-90 rounded-lg shadow-md border p-6 flex flex-col items-center text-center hover:shadow-xl transition">
            <img src="/src/13.jpg" alt="Sustainable Farming" className="h-24 mb-2 rounded" />
            <h2 className="text-xl font-bold mb-1 text-yellow-800">Sustainable Farming</h2>
            <p className="text-gray-600 text-sm">Gentle bee colony care and eco-friendly practices for a better planet.</p>
          </div>
          <div className="flex-1 bg-white bg-opacity-90 rounded-lg shadow-md border p-6 flex flex-col items-center text-center hover:shadow-xl transition">
            <img src="/src/14.jpg" alt="Gift Packs" className="h-24 mb-2 rounded" />
            <h2 className="text-xl font-bold mb-1 text-yellow-800">Gift Packs Available</h2>
            <p className="text-gray-600 text-sm">Share the sweetness! Beautifully packed honey jars for every occasion.</p>
          </div>
        </div>
      </div>

      {/* Products grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
        {productData.map((product, idx) => (
          <div key={product.id || idx} className="border rounded p-4 bg-white shadow-sm hover:shadow-lg transition">
            <img
              src={product.image}
              alt={product.name}
              className="h-56 mx-auto"
            />
            <h3 className="text-lg font-bold mt-2">
              {product.name}
            </h3>
            <p className="text-orange-600 font-semibold">
              ₹{product.price}
            </p>

            <button
              onClick={() => {
                // Go to product detail page with product index as id
                navigate(`/product/${idx}`);
              }}
              className="mt-3 w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600 transition"
            >
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
