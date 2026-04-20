import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import axios from 'axios';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, clearCart, submitQuotation, getCartTotal } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [quotationSubmitted, setQuotationSubmitted] = useState(false);

  const handleSubmitQuotation = async () => {
    setIsSubmitting(true);
    try {
      const customerId = localStorage.getItem('customerId');
      if (!customerId) throw new Error('No customer ID found. Please log in again.');
      const apiUrl = import.meta.env.VITE_API_URL || process.env.VITE_API_URL;
      const products = cart.map(item => ({
        productRequestInfoId: 0, // auto-generated
        productId: item.id || item.productId,
        stock: item.quantity // use the quantity in cart as stock
      }));
      const payload = {
        quotationRequestId: 0, // auto-generated
        gadgethubQuotationRequestId: 0, // auto-generated
        customerId: Number(customerId),
        status: 'Pending',
        products
      };
      await axios.post(`${apiUrl}/api/QuotationRequest`, payload);
      clearCart();
      setQuotationSubmitted(true);
    } catch (err) {
      alert('Failed to submit quotation request. Please try again.');
    }
    setIsSubmitting(false);
    // Reset the success message after 3 seconds
    setTimeout(() => {
      setQuotationSubmitted(false);
    }, 3000);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12 animate-in slide-in-from-bottom duration-800">
          <ShoppingBag className="h-24 w-24 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-600">Add some products to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-xl shadow-lg p-6 animate-in slide-in-from-top duration-800">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
          <button
            onClick={clearCart}
            className="text-red-600 hover:text-red-700 text-sm font-medium transition-all duration-200 hover:scale-105"
          >
            Clear Cart
          </button>
        </div>

        <div className="space-y-4 mb-6">
          {cart.map((item, index) => (
            <div key={item.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all duration-300 animate-in slide-in-from-left duration-500" style={{ animationDelay: `${index * 100}ms` }}>
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-md hover:scale-105 transition-transform duration-200"
              />
              
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
                {/* Price removed as per requirements */}
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="p-1 text-gray-500 hover:text-gray-700 transition-all duration-200 hover:scale-110"
                >
                  <Minus className="h-4 w-4" />
                </button>
                
                <span className="text-lg font-medium min-w-[2rem] text-center">
                  {item.quantity}
                </span>
                
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="p-1 text-gray-500 hover:text-gray-700 transition-all duration-200 hover:scale-110"
                >
                  <Plus className="h-4 w-4" />
                </button>
                
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-red-500 hover:text-red-700 transition-all duration-200 ml-4 hover:scale-110"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              {/* Per-item total removed as per requirements */}
            </div>
          ))}
        </div>

        <div className="border-t pt-6">
          {/* Cart total removed as per requirements */}

          {quotationSubmitted && (
            <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg animate-in slide-in-from-top duration-500">
              <p className="text-green-800 font-medium">
                Quotation submitted successfully! You can track its progress in your dashboard.
              </p>
            </div>
          )}

          <button
            onClick={handleSubmitQuotation}
            disabled={isSubmitting}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
          >
            {isSubmitting ? 'Submitting Quotation...' : 'Request Quotation'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart; 