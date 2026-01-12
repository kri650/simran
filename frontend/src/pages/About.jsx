import React from 'react';
import { FaLeaf, FaCertificate, FaHeart, FaUsers, FaBolt, FaShieldAlt, FaTrophy, FaStar, FaCheckCircle } from 'react-icons/fa';
import videoSrc from '../vid.mp4';

const About = () => {
  return (
    <div>
      {/* Video Hero Section */}
      <div className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden bg-black">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover opacity-90"
        >
          <source src={videoSrc} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {/* Video Overlay with Text */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60 flex items-center justify-center">
          <div className="text-center text-white px-4 max-w-4xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fadeIn">
              About Organic Honey
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 animate-fadeIn">
              We're passionate about bringing you the purest, most authentic honey directly from nature's finest sources.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

      {/* Mission Statement Banner */}
      <div className="mb-20 text-center">
        <div className="inline-block bg-gradient-to-r from-honey-100 to-organic-100 px-6 py-2 rounded-full mb-4">
          <span className="text-honey-700 font-semibold">🐝 Our Mission</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
          Pure Honey, Pure Trust
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Bringing nature's golden nectar from the finest beekeepers to your table, 
          with complete transparency and unwavering commitment to quality.
        </p>
      </div>

      {/* Our Story - Enhanced */}
      <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
        <div className="order-2 md:order-1">
          <div className="inline-block bg-honey-100 px-4 py-1 rounded-full mb-4">
            <span className="text-honey-700 text-sm font-semibold">Est. 2020</span>
          </div>
          <h2 className="text-4xl font-bold mb-6 text-gray-800">Our Story</h2>
          <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
            <p>
              Founded with a passion for <span className="font-semibold text-honey-700">100% pure and organic honey</span>, 
              we work directly with beekeepers from pristine forests and organic farms across 15 countries.
            </p>
            <p>
              Every jar tells a story - from the <span className="font-semibold">wild Himalayan forests</span> to the 
              <span className="font-semibold"> lavender fields of France</span>, each honey variety captures 
              the unique essence of its origin.
            </p>
            <p>
              Our commitment goes beyond selling honey. We preserve traditional beekeeping practices, 
              support local communities, and ensure the highest standards of <span className="font-semibold text-organic-700">purity and sustainability</span>.
            </p>
          </div>
          <div className="mt-8 flex gap-4">
            <div className="text-center p-4 bg-gradient-to-br from-honey-50 to-orange-50 rounded-lg">
              <div className="text-3xl font-bold text-honey-700">24+</div>
              <div className="text-sm text-gray-600">Honey Varieties</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-organic-50 to-green-50 rounded-lg">
              <div className="text-3xl font-bold text-organic-700">15</div>
              <div className="text-sm text-gray-600">Countries</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-lg">
              <div className="text-3xl font-bold text-amber-700">10k+</div>
              <div className="text-sm text-gray-600">Happy Customers</div>
            </div>
          </div>
        </div>
        <div className="order-1 md:order-2">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-honey-200 to-organic-200 rounded-2xl blur-xl opacity-30"></div>
            <img
              src="https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Premium Raw Honey"
              className="relative rounded-2xl shadow-2xl w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </div>

      {/* Our Values - Enhanced */}
      <div className="mb-20 bg-gradient-to-br from-gray-50 to-honey-50 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-gray-800">Our Core Values</h2>
            <p className="text-lg text-gray-600">The principles that guide everything we do</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-center group">
              <div className="bg-gradient-to-br from-honey-100 to-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <FaLeaf className="text-4xl text-honey-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">100% Organic</h3>
              <p className="text-gray-600 leading-relaxed">
                Only certified organic honey from sustainable, chemical-free sources
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-center group">
              <div className="bg-gradient-to-br from-organic-100 to-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <FaCertificate className="text-4xl text-organic-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Lab Tested</h3>
              <p className="text-gray-600 leading-relaxed">
                Every batch rigorously tested for purity, quality, and authenticity
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-center group">
              <div className="bg-gradient-to-br from-red-100 to-pink-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <FaHeart className="text-4xl text-red-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Ethical</h3>
              <p className="text-gray-600 leading-relaxed">
                Fair trade practices supporting local beekeepers and communities
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-center group">
              <div className="bg-gradient-to-br from-blue-100 to-cyan-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <FaUsers className="text-4xl text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Community</h3>
              <p className="text-gray-600 leading-relaxed">
                Building a community of health-conscious, eco-friendly consumers
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quality Process Section - NEW */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-gray-800">Our Quality Process</h2>
          <p className="text-lg text-gray-600">From hive to home - ensuring excellence at every step</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="relative">
            <div className="bg-gradient-to-br from-honey-50 to-orange-50 p-8 rounded-2xl border-2 border-honey-200 hover:border-honey-400 transition-all">
              <div className="absolute -top-4 -left-4 bg-honey-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold shadow-lg">
                1
              </div>
              <FaLeaf className="text-5xl text-honey-600 mb-4" />
              <h3 className="text-2xl font-bold mb-3 text-gray-800">Sourcing</h3>
              <p className="text-gray-700 leading-relaxed">
                Partnering with certified organic beekeepers from pristine, pollution-free environments across the globe.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-organic-50 to-green-50 p-8 rounded-2xl border-2 border-organic-200 hover:border-organic-400 transition-all">
              <div className="absolute -top-4 -left-4 bg-organic-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold shadow-lg">
                2
              </div>
              <FaShieldAlt className="text-5xl text-organic-600 mb-4" />
              <h3 className="text-2xl font-bold mb-3 text-gray-800">Testing</h3>
              <p className="text-gray-700 leading-relaxed">
                Comprehensive laboratory testing for purity, antibiotics, pesticides, and adulteration before packaging.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 p-8 rounded-2xl border-2 border-amber-200 hover:border-amber-400 transition-all">
              <div className="absolute -top-4 -left-4 bg-amber-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold shadow-lg">
                3
              </div>
              <FaTrophy className="text-5xl text-amber-600 mb-4" />
              <h3 className="text-2xl font-bold mb-3 text-gray-800">Delivery</h3>
              <p className="text-gray-700 leading-relaxed">
                Temperature-controlled packaging and fast delivery to ensure maximum freshness and quality retention.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Awards & Certifications - NEW */}
      <div className="mb-20 bg-gradient-to-r from-honey-500 to-organic-500 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-16 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Awards & Recognition</h2>
            <p className="text-lg text-white/90">Trusted by customers, certified by experts</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-white/20 backdrop-blur-sm w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaCertificate className="text-5xl" />
              </div>
              <h3 className="text-xl font-bold mb-2">FSSAI Certified</h3>
              <p className="text-white/80">Food Safety Standards</p>
            </div>
            <div className="text-center">
              <div className="bg-white/20 backdrop-blur-sm w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaLeaf className="text-5xl" />
              </div>
              <h3 className="text-xl font-bold mb-2">Organic India</h3>
              <p className="text-white/80">100% Organic Certified</p>
            </div>
            <div className="text-center">
              <div className="bg-white/20 backdrop-blur-sm w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaStar className="text-5xl" />
              </div>
              <h3 className="text-xl font-bold mb-2">4.9/5 Rating</h3>
              <p className="text-white/80">10,000+ Reviews</p>
            </div>
            <div className="text-center">
              <div className="bg-white/20 backdrop-blur-sm w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaTrophy className="text-5xl" />
              </div>
              <h3 className="text-xl font-bold mb-2">Best Honey 2024</h3>
              <p className="text-white/80">National Award</p>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us - Enhanced */}
      <div
        className="mb-20 relative py-16 w-full"
        style={{
          backgroundImage: "url('/src/back.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Overlay for readability, more transparent */}
        <div className="absolute inset-0 bg-white bg-opacity-30"></div>
        <div className="relative z-10 flex flex-col items-center justify-center w-full px-2 sm:px-6 lg:px-8">
          <div className="text-center mb-12 w-full">
            <h2 className="text-4xl font-bold mb-4 text-gray-800">Why Choose Us</h2>
            <p className="text-lg text-gray-600">What makes our honey special</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 w-full max-w-6xl">
            <div className="flex items-start space-x-4 bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all">
              <div className="text-green-500 text-3xl flex-shrink-0">
                <FaCheckCircle />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">No Adulteration</h3>
                <p className="text-gray-600 leading-relaxed">
                  100% pure honey with no added sugar, syrups, or artificial ingredients. Lab-tested for authenticity.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4 bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all">
              <div className="text-green-500 text-3xl flex-shrink-0">
                <FaCheckCircle />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">Direct from Source</h3>
                <p className="text-gray-600 leading-relaxed">
                  We work directly with beekeepers, eliminating middlemen and ensuring fair prices.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4 bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all">
              <div className="text-green-500 text-3xl flex-shrink-0">
                <FaCheckCircle />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">Transparent Labeling</h3>
                <p className="text-gray-600 leading-relaxed">
                  Complete information about origin, harvest date, beekeeper details, and lab test reports.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4 bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all">
              <div className="text-green-500 text-3xl flex-shrink-0">
                <FaCheckCircle />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">Customer Satisfaction</h3>
                <p className="text-gray-600 leading-relaxed">
                  Thousands of happy customers trust us for their daily honey needs with 4.9/5 rating.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4 bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all">
              <div className="text-green-500 text-3xl flex-shrink-0">
                <FaCheckCircle />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">Temperature Controlled</h3>
                <p className="text-gray-600 leading-relaxed">
                  Special packaging and delivery to maintain honey's natural enzymes and properties.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4 bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all">
              <div className="text-green-500 text-3xl flex-shrink-0">
                <FaCheckCircle />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">Eco-Friendly Packaging</h3>
                <p className="text-gray-600 leading-relaxed">
                  Sustainable, recyclable glass jars that preserve quality and protect the environment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-honey-500 to-organic-500 p-12 md:p-16 rounded-2xl text-center text-white shadow-2xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience Pure Honey Today</h2>
        <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
          Join thousands of happy customers who have made the switch to pure, organic honey
        </p>
        <button
          onClick={() => window.location.href = '/products'}
          className="bg-white text-honey-600 hover:bg-gray-100 font-bold py-4 px-10 rounded-lg transition-all transform hover:scale-105 shadow-lg text-lg"
        >
          Shop Now →
        </button>
      </div>
      </div>
    </div>
  );
};

export default About;
