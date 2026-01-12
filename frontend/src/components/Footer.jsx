import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTwitter, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-honey-400">🍯 Organic Honey</h3>
            <p className="text-gray-300 text-sm">
              Pure, natural, and organic honey sourced directly from trusted beekeepers. 
              Lab-tested for quality and purity.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-honey-400 transition">Home</Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-300 hover:text-honey-400 transition">Products</Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-honey-400 transition">About Us</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-honey-400 transition">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex items-center space-x-2">
                <FaPhone />
                <span>+91 1234567890</span>
              </li>
              <li className="flex items-center space-x-2">
                <FaEnvelope />
                <span>info@organichoney.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <FaMapMarkerAlt />
                <span>Mumbai, India</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-honey-400 transition">
                <FaFacebook className="text-2xl" />
              </a>
              <a href="#" className="text-gray-300 hover:text-honey-400 transition">
                <FaInstagram className="text-2xl" />
              </a>
              <a href="#" className="text-gray-300 hover:text-honey-400 transition">
                <FaTwitter className="text-2xl" />
              </a>
            </div>
            <div className="mt-4">
              <p className="text-sm text-gray-300 mb-2">Subscribe to our newsletter</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="px-3 py-2 bg-gray-700 text-white rounded-l-lg focus:outline-none"
                />
                <button className="bg-honey-500 hover:bg-honey-600 px-4 py-2 rounded-r-lg transition">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Organic Honey. All rights reserved.</p>
          <p className="mt-2">Made with ❤️ for nature lovers</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
