 
 
 
 
 
 
 
 import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Mail, Lock, User, Eye, EyeOff, ArrowLeft } from 'lucide-react';

const AuthForm = ({ onSuccess }) => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerAddress: '',
    customerPhone: '',
    customerPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [resetMessage, setResetMessage] = useState('');
  const { login, register, isLoading } = useAuth();

  // Function to show popup message
  const showPopupMessage = (message, isSuccess = true) => {
    const popup = document.createElement('div');
    popup.className = `auth-popup fixed top-4 right-4 px-6 py-3 rounded-lg shadow-lg z-50 transform transition-all duration-300 ${
      isSuccess 
        ? 'bg-green-500 text-white' 
        : 'bg-red-500 text-white'
    }`;
    popup.textContent = message;
    popup.style.opacity = '0';
    popup.style.transform = 'translateX(100%)';
    
    document.body.appendChild(popup);
    
    // Animate in
    setTimeout(() => {
      popup.style.opacity = '1';
      popup.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
      popup.style.opacity = '0';
      popup.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (popup.parentNode) {
          popup.parentNode.removeChild(popup);
        }
      }, 300);
    }, 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      let success = false;
      if (isLogin) {
        success = await login(formData.customerEmail, formData.customerPassword);
      } else {
        success = await register(
          formData.customerName,
          formData.customerEmail,
          formData.customerAddress,
          formData.customerPhone,
          formData.customerPassword
        );
      }

      if (success) {
        showPopupMessage(isLogin ? 'Login successful! Welcome back!' : 'Registration successful! Welcome to GadgetHub!', true);
        if (onSuccess) onSuccess();
        setTimeout(() => {
          navigate('/'); // Redirect to main page after showing success message
        }, 1000);
      } else {
        showPopupMessage(isLogin ? 'Login failed. Please check your credentials.' : 'Registration failed. Please try again.', false);
        setError('Authentication failed. Please try again.');
      }
    } catch (err) {
      showPopupMessage('An error occurred. Please try again.', false);
      setError('An error occurred. Please try again.');
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8 transform transition-all duration-300 animate-in slide-in-from-bottom-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-gray-600">
            {isLogin ? 'Sign in to your account' : 'Join our PC components store'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  name="customerName"
                  placeholder="Full Name"
                  value={formData.customerName}
                  onChange={handleChange}
                  required={!isLogin}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                />
              </div>
              <div className="relative">
                <input
                  type="text"
                  name="customerAddress"
                  placeholder="Address"
                  value={formData.customerAddress}
                  onChange={handleChange}
                  required={!isLogin}
                  className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors mt-2"
                />
              </div>
              <div className="relative">
                <input
                  type="text"
                  name="customerPhone"
                  placeholder="Phone Number"
                  value={formData.customerPhone}
                  onChange={handleChange}
                  required={!isLogin}
                  className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors mt-2"
                />
              </div>
            </>
          )}

          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="email"
              name="customerEmail"
              placeholder="Email Address"
              value={formData.customerEmail}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
            />
          </div>

          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              name="customerPassword"
              placeholder="Password"
              value={formData.customerPassword}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
              ) : (
                <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
              )}
            </button>
          </div>

          {error && (
            <div className="text-red-600 text-sm text-center bg-red-50 p-3 rounded-lg animate-in fade-in duration-200">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02]"
          >
            {isLoading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Create Account')}
          </button>
        </form>

        <div className="mt-6 text-center space-y-3">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="block w-full text-blue-600 hover:text-blue-700 font-medium transition-colors"
          >
            {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
          </button>
        </div>
      </div>
      
      {/* Scoped CSS for auth popup */}
      <style jsx>{`
        .auth-popup {
          font-family: inherit;
          font-size: 14px;
          font-weight: 500;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
          border-radius: 8px;
          min-width: 280px;
          max-width: 400px;
          word-wrap: break-word;
        }
        
        .auth-popup.bg-green-500 {
          background-color: #10b981;
          color: white;
        }
        
        .auth-popup.bg-red-500 {
          background-color: #ef4444;
          color: white;
        }
      `}</style>
    </div>
  );
};

export default AuthForm; 