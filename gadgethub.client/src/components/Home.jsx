
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useCart } from '../contexts/CartContext';
import { ArrowRight, Star, Shield, Truck, Headphones, Zap, Monitor, Mouse, Keyboard } from 'lucide-react';
import pcimage1 from '../assets/pcimage1.png';
import pcimage2 from '../assets/pcimage2.png';


const Home = ({ onNavigate }) => {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const apiUrl = import.meta.env.VITE_API_URL || process.env.VITE_API_URL;
        const response = await axios.get(`${apiUrl}/api/Product/getAllProducts`);
        if (Array.isArray(response.data)) {
          setProducts(response.data);
        } else {
          setProducts([]);
        }
      } catch (err) {
        setError('Failed to load products.');
        setProducts([]);
      }
      setLoading(false);
    };
    fetchProducts();
  }, []);

  // Sort by productId descending and take top 3
  const featuredProducts = [...products]
    .sort((a, b) => (b.productId || 0) - (a.productId || 0))
    .slice(0, 3);

  const features = [
    {
      icon: Shield,
      title: 'Secure Shopping',
      description: 'Your data is protected with enterprise-grade security'
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'Free shipping on orders over Rs.100 with 3-day delivery'
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Expert customer support available around the clock'
    },
    {
      icon: Star,
      title: 'Quality Guarantee',
      description: 'All products come with manufacturer warranty'
    }
  ];

  const categories = [
    { name: 'Gaming Mice', icon: Mouse, count: '50+ Products' },
    { name: 'Keyboards', icon: Keyboard, count: '40+ Products' },
    { name: 'Monitors', icon: Monitor, count: '30+ Products' },
    { name: 'Components', icon: Zap, count: '100+ Products' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          {/* Background Images */}
          <div className="absolute inset-0 flex items-center justify-between pointer-events-none">
            {/* Left Image */}
            <div className="hidden lg:block w-1/3 animate-in slide-in-from-left duration-1000">
              <img 
                src={pcimage1} 
                alt="PC Components" 
                className="w-full max-w-md mx-auto opacity-70 transition-transform duration-300 transform hover:scale-105"
              />
            </div>
            
            {/* Right Image */}
            <div className="hidden lg:block w-1/3 animate-in slide-in-from-right duration-1000">
              <img 
                src={pcimage2} 
                alt="PC Components" 
                className="w-full max-w-md mx-auto opacity-70 transition-transform duration-300 transform hover:scale-105"
              />
            </div>
          </div>
          
          {/* Text Content (on top) */}
          <div className="relative z-10 text-center animate-in slide-in-from-bottom duration-1000">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 animate-in slide-in-from-bottom duration-1000 delay-200">
              Welcome to <span className="text-blue-300">GadgetHub</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto animate-in slide-in-from-bottom duration-1000 delay-400">
              Your ultimate destination for premium PC components, gaming gear, and tech accessories
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in slide-in-from-bottom duration-1000 delay-600">
              <button
                onClick={() => onNavigate('products')}
                className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg transform hover:scale-105 hover:shadow-xl"
              >
                <span>Shop Now</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-400 rounded-full opacity-20 animate-pulse animate-bounce"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-400 rounded-full opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-blue-300 rounded-full opacity-20 animate-pulse delay-500 animate-bounce"></div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-in slide-in-from-top duration-800">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose GadgetHub?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're committed to providing the best shopping experience for tech enthusiasts
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-xl bg-gray-50 hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 hover:shadow-lg animate-in slide-in-from-bottom duration-800" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-in slide-in-from-top duration-800">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Shop by Category</h2>
            <p className="text-lg text-gray-600">Find exactly what you're looking for</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => onNavigate('products')}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-2 group transform hover:scale-105 animate-in slide-in-from-bottom duration-800" style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-all duration-300 group-hover:scale-110">
                  <category.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-gray-600">{category.count}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-in slide-in-from-top duration-800">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Products</h2>
            <p className="text-lg text-gray-600">Hand-picked deals just for you</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {loading ? (
              <div className="col-span-3 text-center py-12">
                <p className="text-gray-500 text-lg">Loading products...</p>
              </div>
            ) : error ? (
              <div className="col-span-3 text-center py-12">
                <p className="text-red-500 text-lg">{error}</p>
              </div>
            ) : featuredProducts.length === 0 ? (
              <div className="col-span-3 text-center py-12">
                <p className="text-gray-500 text-lg">No featured products found.</p>
              </div>
            ) : (
              featuredProducts.map((product, idx) => (
                <div key={product.productId} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-in slide-in-from-bottom duration-800 flex flex-col" style={{ animationDelay: `${idx * 100}ms` }}>
                  <div className="relative">
                    <img
                      src={product.productPicture}
                      alt={product.productName}
                      className="w-full h-64 object-cover transition-transform duration-300 hover:scale-110"
                    />
                    {product.productOriginalPrice && product.productPrice && (
                      <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        Save ${(product.productOriginalPrice - product.productPrice).toFixed(2)}
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-semibold text-gray-900 mb-6 flex-grow">{product.productName}</h3>
                    <button
                      onClick={() => addToCart(product)}
                      className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-all duration-300 font-semibold transform hover:scale-105 mt-auto"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
          
          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('products')}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-all duration-300 font-semibold inline-flex items-center space-x-2 transform hover:scale-105 animate-in slide-in-from-bottom duration-800 delay-500"
            >
              <span>View All Products</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="py-16 bg-blue-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-in slide-in-from-bottom duration-800">
          <h2 className="text-3xl font-bold text-white mb-4">Stay Updated</h2>
          <p className="text-xl text-blue-100 mb-8">
            Get the latest deals and product updates delivered to your inbox
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all duration-200"
            />
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-all duration-300 font-semibold transform hover:scale-105">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home; 