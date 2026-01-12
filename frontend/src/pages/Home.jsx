import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaLeaf, FaShieldAlt, FaCertificate, FaTruck, FaChevronLeft, FaChevronRight, FaHeart, FaStar, FaUsers, FaAward, FaCheckCircle } from 'react-icons/fa';
import image1 from '../imange1.jpg';
import image2 from '../image2.jpg';
import image3 from '../image3.jpg';
import image4 from '../image4.jpg';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [hoveredBenefit, setHoveredBenefit] = useState(null);
  const scrollContainerRef = useRef(null);

  const slides = [
    {
      title: "Pure Organic Honey",
      subtitle: "From Nature to You",
      description: "100% Natural, Lab-Tested, and Certified Organic Honey. No additives, no preservatives - just pure goodness from the hive.",
      image: "https://images.pexels.com/photos/4022090/pexels-photo-4022090.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800",
      bgGradient: "from-amber-50 via-orange-50 to-yellow-100",
      features: ["🍯 100% Pure & Natural", "🏆 FSSAI Certified", "🌿 Pesticide Free", "⚡ Rich in Antioxidants"],
      price: "Starting from ₹249",
      badge: "Best Seller"
    },
    {
      title: "Pure Forest Honey",
      subtitle: "Wild & Natural",
      description: "Collected from deep forest hives, rich in natural enzymes and minerals. Experience the authentic taste of wilderness.",
      image: "https://images.pexels.com/photos/5946075/pexels-photo-5946075.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800",
      bgGradient: "from-emerald-50 via-teal-50 to-cyan-100",
      features: ["🌲 Wild Forest Source", "💪 High Enzyme Content", "🍂 Dark & Rich Flavor", "✨ Natural Minerals"],
      price: "Starting from ₹349",
      badge: "Premium"
    },
    {
      title: "Premium Raw Honey",
      subtitle: "Unfiltered & Unpasteurized",
      description: "Straight from the hive to your table. Packed with antioxidants, vitamins, and natural goodness.",
      image: "https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800",
      bgGradient: "from-rose-50 via-pink-50 to-fuchsia-100",
      features: ["🥇 Unprocessed Raw Honey", "🌺 Contains Pollen", "💎 Maximum Nutrients", "🔥 No Heat Treatment"],
      price: "Starting from ₹299",
      badge: "Raw & Pure"
    },
    {
      title: "Tulsi Infused Honey",
      subtitle: "Immunity Booster",
      description: "Combined power of pure honey and holy basil. Perfect for boosting immunity and overall wellness.",
      image: "https://images.pexels.com/photos/3622479/pexels-photo-3622479.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800",
      bgGradient: "from-violet-50 via-purple-50 to-indigo-100",
      features: ["🌿 Holy Basil Infused", "🛡️ Immunity Booster", "💚 Anti-inflammatory", "🍃 Stress Relief"],
      price: "Starting from ₹399",
      badge: "Health Special"
    }
  ];

  // Health Benefits Data with detailed information
  const healthBenefits = [
    {
      id: 1,
      icon: "💪",
      title: "Boosts Immunity",
      description: "Rich in antioxidants and antibacterial properties that strengthen your immune system and protect against infections.",
      gradient: "from-honey-50 to-orange-50",
      iconGradient: "from-honey-500 to-orange-500",
      textColor: "text-honey-700",
      hoverTextColor: "text-honey-800",
      hoverBorder: "hover:border-honey-300",
      linkColor: "text-honey-600",
      detailedInfo: {
        keyPoints: ["Contains powerful antioxidants", "Natural antibacterial properties", "Rich in vitamins & minerals"],
        benefits: ["Fights cold & flu", "Reduces allergies", "Strengthens white blood cells"],
        howToUse: "Take 1 tablespoon daily on empty stomach"
      }
    },
    {
      id: 2,
      icon: "🌿",
      title: "Improves Digestion",
      description: "Natural enzymes and prebiotics promote healthy gut bacteria, aid digestion, and soothe stomach issues.",
      gradient: "from-organic-50 to-green-50",
      iconGradient: "from-organic-500 to-green-500",
      textColor: "text-organic-700",
      hoverTextColor: "text-organic-800",
      hoverBorder: "hover:border-green-300",
      linkColor: "text-organic-600",
      detailedInfo: {
        keyPoints: ["Natural digestive enzymes", "Prebiotic properties", "Soothes inflammation"],
        benefits: ["Relieves acid reflux", "Prevents ulcers", "Improves nutrient absorption"],
        howToUse: "Mix with warm water before meals"
      }
    },
    {
      id: 3,
      icon: "⚡",
      title: "Natural Energy Source",
      description: "Natural sugars provide instant and sustained energy without the crash of refined sugars.",
      gradient: "from-amber-50 to-yellow-50",
      iconGradient: "from-amber-500 to-yellow-500",
      textColor: "text-amber-700",
      hoverTextColor: "text-amber-800",
      hoverBorder: "hover:border-yellow-300",
      linkColor: "text-amber-600",
      detailedInfo: {
        keyPoints: ["Natural fructose & glucose", "Quick absorption", "Sustained energy release"],
        benefits: ["Boosts athletic performance", "Reduces fatigue", "Enhances mental clarity"],
        howToUse: "Consume before workouts or activities"
      }
    },
    {
      id: 4,
      icon: "❤️",
      title: "Heart Health",
      description: "Helps reduce cholesterol levels and supports cardiovascular health with powerful antioxidants.",
      gradient: "from-red-50 to-pink-50",
      iconGradient: "from-red-500 to-pink-500",
      textColor: "text-red-700",
      hoverTextColor: "text-red-800",
      hoverBorder: "hover:border-red-300",
      linkColor: "text-red-600",
      detailedInfo: {
        keyPoints: ["Reduces bad cholesterol (LDL)", "Increases good cholesterol (HDL)", "Antioxidant-rich"],
        benefits: ["Lowers blood pressure", "Prevents heart disease", "Improves circulation"],
        howToUse: "1 tablespoon with cinnamon daily"
      }
    },
    {
      id: 5,
      icon: "✨",
      title: "Skin Care",
      description: "Natural moisturizing and healing properties promote healthy, glowing skin and wound healing.",
      gradient: "from-purple-50 to-indigo-50",
      iconGradient: "from-purple-500 to-indigo-500",
      textColor: "text-purple-700",
      hoverTextColor: "text-purple-800",
      hoverBorder: "hover:border-purple-300",
      linkColor: "text-purple-600",
      detailedInfo: {
        keyPoints: ["Natural moisturizer", "Antibacterial healing", "Anti-aging properties"],
        benefits: ["Treats acne & scars", "Reduces wrinkles", "Heals wounds faster"],
        howToUse: "Apply as face mask or consume daily"
      }
    },
    {
      id: 6,
      icon: "😴",
      title: "Better Sleep",
      description: "Promotes restful sleep by supporting melatonin production and stabilizing blood sugar levels at night.",
      gradient: "from-blue-50 to-cyan-50",
      iconGradient: "from-blue-500 to-cyan-500",
      textColor: "text-blue-700",
      hoverTextColor: "text-blue-800",
      hoverBorder: "hover:border-blue-300",
      linkColor: "text-blue-600",
      detailedInfo: {
        keyPoints: ["Supports melatonin release", "Stabilizes blood sugar", "Calms nervous system"],
        benefits: ["Faster sleep onset", "Deeper sleep quality", "Reduces nighttime waking"],
        howToUse: "Take 1 spoon with warm milk before bed"
      }
    }
  ];

  // Auto-rotate carousel every 2.5 seconds (faster & smoother)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 2500);

    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div>
      {/* Hero Carousel Section - Auto-changing Posters */}
      <section className="relative h-[600px] overflow-hidden">
        {/* Slides Container */}
        <div className="relative h-full">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                index === currentSlide
                  ? 'opacity-100 translate-x-0'
                  : index < currentSlide
                  ? 'opacity-0 -translate-x-full'
                  : 'opacity-0 translate-x-full'
              }`}
            >
              {/* Background Image with Overlay */}
              <div className="absolute inset-0">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/40"></div>
              </div>

              {/* Content */}
              <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center h-full">
                  <div className="max-w-3xl text-white">
                    {/* Badge */}
                    <span className="inline-block bg-orange-500 text-white px-6 py-2 rounded-full text-sm font-bold mb-6 animate-pulse shadow-xl border-2 border-orange-400">
                      {slide.badge}
                    </span>

                    {/* Title */}
                    <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight" style={{ textShadow: '4px 4px 8px rgba(0,0,0,0.8), 2px 2px 4px rgba(0,0,0,0.9)' }}>
                      {slide.title}
                    </h1>

                    {/* Subtitle */}
                    <p className="text-3xl md:text-4xl font-bold mb-6 text-orange-300" style={{ textShadow: '3px 3px 6px rgba(0,0,0,0.7)' }}>
                      {slide.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-xl md:text-2xl mb-8 text-gray-100 leading-relaxed font-medium" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
                      {slide.description}
                    </p>

                    {/* Features Grid */}
                    <div className="grid grid-cols-2 gap-3">
                      {slide.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center text-sm md:text-base bg-white/90 text-gray-800 px-4 py-3 rounded-lg shadow-md font-medium">
                          <FaCheckCircle className="text-green-600 mr-2 flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-4 rounded-full transition-all duration-300 group"
          aria-label="Previous slide"
        >
          <FaChevronLeft className="text-2xl group-hover:scale-125 transition-transform" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-4 rounded-full transition-all duration-300 group"
          aria-label="Next slide"
        >
          <FaChevronRight className="text-2xl group-hover:scale-125 transition-transform" />
        </button>

        {/* Dots Navigation */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 rounded-full ${
                index === currentSlide
                  ? 'bg-orange-500 w-12 h-3'
                  : 'bg-white/50 hover:bg-white/80 w-3 h-3'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Scrolling Features Bar */}
      <section className="bg-gradient-to-r from-orange-50 via-yellow-50 to-orange-50 py-6 border-y-2 border-orange-200 overflow-hidden shadow-sm">
        <div className="animate-scroll whitespace-nowrap">
          <div className="inline-flex items-center space-x-16">
            <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-full shadow-sm">
              <span className="text-3xl">🐝</span>
              <span className="font-semibold text-gray-800 text-base">Focused Bee Conservation</span>
            </div>
            <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-full shadow-sm">
              <span className="text-3xl">✨</span>
              <span className="font-semibold text-gray-800 text-base">100% pure, no additives</span>
            </div>
            <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-full shadow-sm">
              <span className="text-3xl">🔥</span>
              <span className="font-semibold text-gray-800 text-base">No heating to cut corners</span>
            </div>
            <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-full shadow-sm">
              <span className="text-3xl">🌾</span>
              <span className="font-semibold text-gray-800 text-base">Gentle bee colony</span>
            </div>
            <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-full shadow-sm">
              <span className="text-3xl">🌱</span>
              <span className="font-semibold text-gray-800 text-base">Sustainable Farming</span>
            </div>
            <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-full shadow-sm">
              <span className="text-3xl">⚡</span>
              <span className="font-semibold text-gray-800 text-base">No processing for taste!</span>
            </div>
            {/* Duplicate for seamless loop */}
            <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-full shadow-sm">
              <span className="text-3xl">🐝</span>
              <span className="font-semibold text-gray-800 text-base">Focused Bee Conservation</span>
            </div>
            <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-full shadow-sm">
              <span className="text-3xl">✨</span>
              <span className="font-semibold text-gray-800 text-base">100% pure, no additives</span>
            </div>
            <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-full shadow-sm">
              <span className="text-3xl">🔥</span>
              <span className="font-semibold text-gray-800 text-base">No heating to cut corners</span>
            </div>
            <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-full shadow-sm">
              <span className="text-3xl">🌾</span>
              <span className="font-semibold text-gray-800 text-base">Gentle bee colony</span>
            </div>
            <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-full shadow-sm">
              <span className="text-3xl">🌱</span>
              <span className="font-semibold text-gray-800 text-base">Sustainable Farming</span>
            </div>
            <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-full shadow-sm">
              <span className="text-3xl">⚡</span>
              <span className="font-semibold text-gray-800 text-base">No processing for taste!</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4">Why Choose Our Honey?</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            We are committed to providing you with the purest, most natural honey straight from trusted beekeepers.
          </p>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-lg hover:bg-honey-50 transition duration-300">
              <div className="bg-honey-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaLeaf className="text-4xl text-honey-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">100% Organic</h3>
              <p className="text-gray-600 leading-relaxed">Certified organic honey from pristine environments, free from pesticides and chemicals</p>
            </div>
            <div className="text-center p-6 rounded-lg hover:bg-organic-50 transition duration-300">
              <div className="bg-organic-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaShieldAlt className="text-4xl text-organic-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Lab Tested</h3>
              <p className="text-gray-600 leading-relaxed">Every batch rigorously tested in certified laboratories for purity and quality assurance</p>
            </div>
            <div className="text-center p-6 rounded-lg hover:bg-honey-50 transition duration-300">
              <div className="bg-honey-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaCertificate className="text-4xl text-honey-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Certified</h3>
              <p className="text-gray-600 leading-relaxed">FSSAI, Organic India, and international quality certifications for your peace of mind</p>
            </div>
            <div className="text-center p-6 rounded-lg hover:bg-organic-50 transition duration-300">
              <div className="bg-organic-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaTruck className="text-4xl text-organic-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Fast Delivery</h3>
              <p className="text-gray-600 leading-relaxed">Quick, secure, and temperature-controlled delivery to preserve honey freshness</p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-gradient-to-r from-honey-500 to-organic-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center text-white">
            <div className="p-6">
              <FaUsers className="text-5xl mx-auto mb-4 opacity-90" />
              <h3 className="text-4xl font-bold mb-2">10,000+</h3>
              <p className="text-lg opacity-90">Happy Customers</p>
            </div>
            <div className="p-6">
              <FaAward className="text-5xl mx-auto mb-4 opacity-90" />
              <h3 className="text-4xl font-bold mb-2">15+</h3>
              <p className="text-lg opacity-90">Awards Won</p>
            </div>
            <div className="p-6">
              <FaStar className="text-5xl mx-auto mb-4 opacity-90" />
              <h3 className="text-4xl font-bold mb-2">4.9/5</h3>
              <p className="text-lg opacity-90">Customer Rating</p>
            </div>
            <div className="p-6">
              <FaCheckCircle className="text-5xl mx-auto mb-4 opacity-90" />
              <h3 className="text-4xl font-bold mb-2">100%</h3>
              <p className="text-lg opacity-90">Quality Assured</p>
            </div>
          </div>
        </div>
      </section>

      {/* Health Benefits Section - Interactive with Expandable Details */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-800">Health Benefits of Pure Honey</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto text-lg">
            Hover over each card to discover detailed information
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {healthBenefits.map((benefit) => (
              <div
                key={benefit.id}
                className={`bg-gradient-to-br ${benefit.gradient} p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer border-2 border-transparent ${benefit.hoverBorder} group`}
                onMouseEnter={() => setHoveredBenefit(benefit.id)}
                onMouseLeave={() => setHoveredBenefit(null)}
              >
                {/* Icon */}
                <div className={`bg-gradient-to-br ${benefit.iconGradient} text-white w-16 h-16 rounded-full flex items-center justify-center mb-4 text-3xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {benefit.icon}
                </div>

                {/* Title */}
                <h3 className={`text-xl font-bold mb-3 ${benefit.textColor} transition-colors`}>
                  {benefit.title}
                </h3>

                {/* Description - Always visible */}
                <p className="text-gray-700 leading-relaxed mb-4 text-sm">
                  {benefit.description}
                </p>

                {/* Expandable Details - Shows on Hover */}
                <div className={`transition-all duration-500 ${hoveredBenefit === benefit.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                  <div className="border-t-2 border-gray-300 pt-4 mt-4 space-y-4">
                    {/* Key Points */}
                    <div className="bg-white/50 rounded-lg p-3">
                      <h4 className="font-bold text-gray-800 mb-2 text-sm flex items-center">
                        <span className="mr-2">🔑</span> Key Points
                      </h4>
                      <ul className="space-y-1.5 text-xs text-gray-700">
                        {benefit.detailedInfo.keyPoints.map((point, idx) => (
                          <li key={idx} className="flex items-start">
                            <span className="text-green-600 mr-1.5 font-bold">✓</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Benefits */}
                    <div className="bg-white/50 rounded-lg p-3">
                      <h4 className="font-bold text-gray-800 mb-2 text-sm flex items-center">
                        <span className="mr-2">💫</span> Benefits
                      </h4>
                      <ul className="space-y-1.5 text-xs text-gray-700">
                        {benefit.detailedInfo.benefits.map((point, idx) => (
                          <li key={idx} className="flex items-start">
                            <span className="text-blue-600 mr-1.5 font-bold">•</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* How to Use */}
                    <div className="bg-gradient-to-r from-honey-100 to-organic-100 rounded-lg p-3">
                      <h4 className="font-bold text-gray-800 mb-1.5 text-sm flex items-center">
                        <span className="mr-2">📋</span> How to Use
                      </h4>
                      <p className="text-xs text-gray-800 font-medium">
                        {benefit.detailedInfo.howToUse}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Hover Indicator */}
                <div className={`mt-4 ${benefit.linkColor} font-semibold text-sm transition-opacity duration-300 ${hoveredBenefit === benefit.id ? 'opacity-0' : 'opacity-100'}`}>
                  Hover to learn more →
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Highlights */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Yummiest Promise</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Pure delicious honey, straight from the hive that helps the farmers thrive.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { 
                name: 'Fennel Farm Honey', 
                image: image1,
                tagline: 'Fresh, floral, refreshing',
                description: 'Summer-friendly, rich in minerals',
                originalPrice: '₹342',
                price: '₹297',
                inStock: true
              },
              { 
                name: 'Himalayan Forest Honey', 
                image: image2,
                tagline: 'Wild, light, floral',
                description: 'Blend of flora, boosts immunity',
                originalPrice: '₹379',
                price: '₹342',
                inStock: true
              },
              { 
                name: 'Lychee Orchard Honey', 
                image: image3,
                tagline: 'Fruity, sweet, tropical',
                description: 'Good for bones, digestion, circulation',
                originalPrice: '₹379',
                price: '₹342',
                inStock: true
              },
              { 
                name: 'Jamun Honey', 
                image: image4,
                tagline: 'Tangy, bittersweet, unique',
                description: 'Rich in antioxidants, supports sugar control',
                originalPrice: '₹379',
                price: '₹342',
                inStock: false
              }
            ].map((product, index) => (
              <div key={index} className="bg-gradient-to-b from-gray-50 to-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 group">
                {/* Product Image */}
                <div className="relative bg-gradient-to-b from-orange-50 to-white p-8 flex items-center justify-center h-80 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="h-full w-full object-contain transform group-hover:scale-110 transition-transform duration-500 drop-shadow-2xl"
                  />
                  {/* Decorative elements */}
                  <div className="absolute top-4 right-4 w-20 h-20 bg-yellow-200 rounded-full blur-3xl opacity-30"></div>
                  <div className="absolute bottom-4 left-4 w-24 h-24 bg-orange-200 rounded-full blur-3xl opacity-30"></div>
                </div>
                
                {/* Product Details */}
                <div className="p-6 text-center">
                  {/* Product Name */}
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
                  
                  {/* Tagline with icon */}
                  <div className="flex items-center justify-center text-sm text-gray-600 mb-2">
                    <span className="mr-2">🌸</span>
                    <span className="italic">{product.tagline}</span>
                  </div>
                  
                  {/* Description */}
                  <p className="text-sm text-gray-600 mb-4 min-h-[40px]">{product.description}</p>
                  
                  {/* Pricing */}
                  <div className="mb-4">
                    <span className="text-gray-400 line-through text-sm mr-2">{product.originalPrice}</span>
                    <span className="text-2xl font-bold text-gray-800">From {product.price}</span>
                  </div>
                  
                  {/* Buy Button */}
                  {product.inStock ? (
                    <Link
                      to="/products"
                      className="block w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
                    >
                      Buy Now
                    </Link>
                  ) : (
                    <button
                      disabled
                      className="block w-full bg-gray-300 text-gray-500 font-semibold py-3 px-6 rounded-lg cursor-not-allowed"
                    >
                      Sold Out
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gift Sets Section */}
      <section className="py-20 bg-gradient-to-b from-orange-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Tasty, Thoughtful Gift Sets</h2>
            <p className="text-gray-600 text-lg mb-8">
              Send the sweetest, healthiest gift and show<br />how much you care
            </p>
            <Link
              to="/products"
              className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Explore
            </Link>
          </div>
        </div>
      </section>

      {/* Hive to Bottle Process */}
      <section className="py-20 bg-gradient-to-b from-white to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              HoneyVeda <span className="text-orange-500">Hive to Bottle</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              A lot of love, care, and bee-charming goes into filling every jar with raw,<br />
              energizing honey that comes right from the hives.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 - Set-up Apiaries */}
            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Set-up<br />Apiaries</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We handpick farms, free-from pesticides and insecticides for beehive-colonies nationwide.
              </p>
              <div className="flex justify-center">
                <div className="text-8xl">🏠🐝</div>
              </div>
            </div>

            {/* Step 2 - Honey Collection and Rotation */}
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Honey Collection and<br />Rotation</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Naturally ripe honey is extracted using simple separation methods. Bee hives are moved to a new location.
              </p>
              <div className="flex justify-center">
                <div className="text-8xl">🍯🔄</div>
              </div>
            </div>

            {/* Step 3 - HoneyVeda Apiary to Home */}
            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">HoneyVeda<br />Apiary to Home</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We deliver the raw honey when you make a purchase. Shipping PAN India to your home.
              </p>
              <div className="flex justify-center">
                <div className="text-8xl">🍯🏡</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Purity Assurance */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-honey-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Purity You Can Trust</h2>
              <p className="text-gray-700 mb-6 text-lg">
                Our honey undergoes rigorous testing to ensure it's free from any adulteration or harmful substances.
              </p>
              <div className="space-y-3">
                <div className="flex items-start space-x-3 bg-white p-4 rounded-lg shadow-sm">
                  <span className="text-green-500 text-2xl flex-shrink-0">✓</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">No Added Sugar</h4>
                    <p className="text-gray-600 text-sm">100% natural sweetness from flowers</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 bg-white p-4 rounded-lg shadow-sm">
                  <span className="text-green-500 text-2xl flex-shrink-0">✓</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">No Artificial Colors or Flavors</h4>
                    <p className="text-gray-600 text-sm">Pure, natural color and taste</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 bg-white p-4 rounded-lg shadow-sm">
                  <span className="text-green-500 text-2xl flex-shrink-0">✓</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">No Antibiotics or Chemicals</h4>
                    <p className="text-gray-600 text-sm">Chemical-free beekeeping practices</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 bg-white p-4 rounded-lg shadow-sm">
                  <span className="text-green-500 text-2xl flex-shrink-0">✓</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">No Heat Treatment</h4>
                    <p className="text-gray-600 text-sm">Preserves natural enzymes and nutrients</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 bg-white p-4 rounded-lg shadow-sm">
                  <span className="text-green-500 text-2xl flex-shrink-0">✓</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">No Adulteration</h4>
                    <p className="text-gray-600 text-sm">Laboratory verified purity</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg border-2 border-honey-200">
              <div className="bg-honey-500 text-white p-4 rounded-lg mb-6">
                <h3 className="text-2xl font-bold mb-2 flex items-center">
                  <FaShieldAlt className="mr-3" />
                  Lab Testing Process
                </h3>
              </div>
              <p className="text-gray-700 mb-6">
                Every batch of honey is tested in NABL-certified laboratories to ensure highest quality standards:
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-honey-100 text-honey-600 w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3 flex-shrink-0">1</div>
                  <div>
                    <h4 className="font-semibold">Moisture Content Analysis</h4>
                    <p className="text-sm text-gray-600">Ensures proper consistency and shelf life</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-honey-100 text-honey-600 w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3 flex-shrink-0">2</div>
                  <div>
                    <h4 className="font-semibold">Sugar Profile Testing</h4>
                    <p className="text-sm text-gray-600">Detects any added sweeteners or syrups</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-honey-100 text-honey-600 w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3 flex-shrink-0">3</div>
                  <div>
                    <h4 className="font-semibold">Antibiotics Residue Check</h4>
                    <p className="text-sm text-gray-600">Ensures no harmful chemicals present</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-honey-100 text-honey-600 w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3 flex-shrink-0">4</div>
                  <div>
                    <h4 className="font-semibold">Heavy Metals Screening</h4>
                    <p className="text-sm text-gray-600">Tests for lead, mercury, and other metals</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-honey-100 text-honey-600 w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3 flex-shrink-0">5</div>
                  <div>
                    <h4 className="font-semibold">Pollen Analysis</h4>
                    <p className="text-sm text-gray-600">Verifies floral source and authenticity</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-honey-100 text-honey-600 w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3 flex-shrink-0">6</div>
                  <div>
                    <h4 className="font-semibold">HMF Level Testing</h4>
                    <p className="text-sm text-gray-600">Confirms no overheating or aging</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm text-green-800 font-semibold">
                  ✓ All test reports available with every purchase
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Use Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4">Ways to Enjoy Our Honey</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Discover delicious and healthy ways to incorporate pure honey into your daily routine
          </p>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg hover:shadow-lg transition duration-300">
              <div className="text-5xl mb-4">🍵</div>
              <h3 className="text-lg font-semibold mb-2">Morning Tea/Coffee</h3>
              <p className="text-gray-600 text-sm">Replace sugar with honey for a healthier, natural sweetness</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-teal-50 rounded-lg hover:shadow-lg transition duration-300">
              <div className="text-5xl mb-4">🥗</div>
              <h3 className="text-lg font-semibold mb-2">Salad Dressing</h3>
              <p className="text-gray-600 text-sm">Mix with olive oil and lemon for delicious vinaigrette</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg hover:shadow-lg transition duration-300">
              <div className="text-5xl mb-4">🥞</div>
              <h3 className="text-lg font-semibold mb-2">Breakfast Topping</h3>
              <p className="text-gray-600 text-sm">Drizzle over pancakes, waffles, or yogurt</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg hover:shadow-lg transition duration-300">
              <div className="text-5xl mb-4">🥛</div>
              <h3 className="text-lg font-semibold mb-2">Warm Milk</h3>
              <p className="text-gray-600 text-sm">Add to warm milk before bed for better sleep</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-honey-500 to-organic-500 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Experience the Purity of Nature
          </h2>
          <p className="text-xl text-white mb-8">
            Order now and get your first jar of organic honey delivered to your doorstep!
          </p>
          <Link to="/products" className="bg-white text-honey-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition">
            Start Shopping
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
