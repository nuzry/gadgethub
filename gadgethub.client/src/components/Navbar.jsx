import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { ShoppingCart, User, LogOut, ChevronDown, Mail, Home, Package, Zap, Clock, History } from 'lucide-react';
import logo from '../assets/logo.png';

const Navbar = ({ currentPage, onPageChange }) => {
  const { user, logout } = useAuth();
  const [customerDetails, setCustomerDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const { cart } = useCart();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      const target = event.target;
      if (!target.closest('.dropdown-container')) {
        setShowProfileDropdown(false);
      }
    };

    if (showProfileDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showProfileDropdown]);

  // ...existing code...

  // Fetch customer details when dropdown opens
  const handleProfileDropdown = async () => {
    if (!showProfileDropdown && user?.customerId) {
      setDetailsLoading(true);
      try {
        const apiUrl = import.meta.env.VITE_API_URL || process.env.VITE_API_URL;
        const response = await axios.get(`${apiUrl}/api/Auth/GetCustomerByID${user.customerId}`);
        setCustomerDetails(response.data);
      } catch (err) {
        setCustomerDetails(null);
      }
      setDetailsLoading(false);
    }
    setShowProfileDropdown((prev) => !prev);
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'cart', label: 'Cart', icon: ShoppingCart },
    { id: 'quotations', label: 'Quotations', icon: Clock },
    { id: 'history', label: 'History', icon: History },
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <button
              onClick={() => onPageChange('home')}
              className="flex items-center space-x-2 hover:opacity-80 transition-opacity duration-200"
            >
              <img 
                src={logo} 
                alt="GadgetHub Logo" 
                className="h-32 w-auto"
              />
            </button>
          </div>

          <div className="hidden lg:flex space-x-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  currentPage === item.id
                    ? 'text-white bg-blue-600 shadow-md'
                    : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50 hover:shadow-sm'
                }`}
              >
                <item.icon className="h-4 w-4" />
                <span>{item.label}</span>
                {item.id === 'cart' && cartItemCount > 0 && (
                  <span className={`ml-1 text-xs rounded-full h-5 w-5 flex items-center justify-center ${
                    currentPage === item.id ? 'bg-blue-500 text-white' : 'bg-blue-600 text-white'
                  }`}>
                    {cartItemCount}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            {/* Notifications removed */}

            <div className="lg:hidden">
              <button
                onClick={() => onPageChange('cart')}
                className="relative p-2 text-gray-700 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
              >
                <ShoppingCart className="h-6 w-6" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
              </button>
            </div>

            <div className="relative dropdown-container">
              <button
                onClick={handleProfileDropdown}
                className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition-colors p-2 rounded-lg hover:bg-gray-50"
              >
                <User className="h-5 w-5" />
                <span className="hidden sm:block">{user?.name}</span>
                <ChevronDown className="h-4 w-4" />
              </button>

              {showProfileDropdown && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-200 z-50">
                  <div className="p-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <User className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{user?.customerName || user?.name}</h3>
                        <p className="text-sm text-gray-600">Customer Account</p>
                      </div>
                    </div>
                    <div className="space-y-3 mb-4">
                      {detailsLoading ? (
                        <div className="text-gray-500 text-sm">Loading...</div>
                      ) : customerDetails ? (
                        <>
                          <div className="flex items-center space-x-3 text-sm">
                            <Mail className="h-4 w-4 text-gray-400" />
                            <span className="text-gray-600">Email:</span>
                            <span className="text-gray-900 font-medium">{customerDetails.customerEmail}</span>
                          </div>
                          <div className="flex items-center space-x-3 text-sm">
                            <User className="h-4 w-4 text-gray-400" />
                            <span className="text-gray-600">Customer ID:</span>
                            <span className="text-gray-900 font-medium">#{customerDetails.customerId}</span>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="flex items-center space-x-3 text-sm">
                            <Mail className="h-4 w-4 text-gray-400" />
                            <span className="text-gray-600">Email:</span>
                            <span className="text-gray-900 font-medium">{user?.customerEmail || user?.email}</span>
                          </div>
                          <div className="flex items-center space-x-3 text-sm">
                            <User className="h-4 w-4 text-gray-400" />
                            <span className="text-gray-600">Customer ID:</span>
                            <span className="text-gray-900 font-medium">#{user?.customerId || user?.id}</span>
                          </div>
                        </>
                      )}
                    </div>
                    <div className="border-t pt-4">
                      <button
                        onClick={() => {
                          onPageChange('profile');
                          setShowProfileDropdown(false);
                        }}
                        className="w-full text-left flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors mb-2"
                      >
                        <User className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-700">View Profile</span>
                      </button>
                      <button
                        onClick={() => {
                          logout();
                          setShowProfileDropdown(false);
                        }}
                        className="w-full flex items-center justify-center space-x-2 bg-red-50 text-red-600 hover:bg-red-100 px-4 py-3 rounded-lg transition-colors"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden pb-4">
          <div className="grid grid-cols-3 gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`flex flex-col items-center space-y-1 py-2 px-2 text-xs font-medium rounded-lg transition-all duration-200 ${
                  currentPage === item.id
                    ? 'text-white bg-blue-600 shadow-md'
                    : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                <div className="relative">
                  <item.icon className="h-5 w-5" />
                  {item.id === 'cart' && cartItemCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                      {cartItemCount}
                    </span>
                  )}
                </div>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 