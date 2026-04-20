import React from 'react';
import { useCart } from '../contexts/CartContext';
import { Clock, CheckCircle, Truck, Package, AlertCircle, Play, Pause } from 'lucide-react';

const Dashboard = () => {
  const { quotations, confirmQuotation } = useCart();

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return (
          <div className="relative">
            <Clock className="h-5 w-5 text-yellow-500" />
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
          </div>
        );
      case 'received':
        return (
          <div className="relative">
            <AlertCircle className="h-5 w-5 text-blue-500" />
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
          </div>
        );
      case 'confirmed':
        return (
          <div className="relative">
            <Play className="h-5 w-5 text-green-500" />
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          </div>
        );
      case 'shipped':
        return (
          <div className="relative">
            <Truck className="h-5 w-5 text-purple-500" />
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
          </div>
        );
      case 'delivered':
        return <Package className="h-5 w-5 text-green-600" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border border-yellow-200';
      case 'received':
        return 'bg-blue-100 text-blue-800 border border-blue-200';
      case 'confirmed':
        return 'bg-green-100 text-green-800 border border-green-200';
      case 'shipped':
        return 'bg-purple-100 text-purple-800 border border-purple-200';
      case 'delivered':
        return 'bg-emerald-100 text-emerald-800 border border-emerald-200';
      default:
        return 'bg-gray-100 text-gray-800 border border-gray-200';
    }
  };

  const getProgressPercentage = (status) => {
    switch (status) {
      case 'pending':
        return 25;
      case 'received':
        return 50;
      case 'confirmed':
        return 75;
      case 'shipped':
        return 90;
      case 'delivered':
        return 100;
      default:
        return 0;
    }
  };

  if (quotations.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <Package className="h-24 w-24 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No orders yet</h2>
          <p className="text-gray-600">Submit your first quotation to see order history here!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Customer Dashboard</h1>

      <div className="space-y-6">
        {quotations.map(quotation => (
          <div key={quotation.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  {getStatusIcon(quotation.status)}
                  <h3 className="text-lg font-semibold text-gray-900">
                    Quotation #{quotation.id}
                  </h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(quotation.status)}`}>
                    {quotation.status.charAt(0).toUpperCase() + quotation.status.slice(1)}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">
                    {quotation.createdAt.toLocaleDateString()}
                  </p>
                  <p className="text-lg font-bold text-gray-900">
                    ${quotation.total.toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Simple Progress Status */}
              <div className="mb-6">
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-medium text-gray-700">Progress:</span>
                  <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(quotation.status)}`}>
                    {quotation.status === 'pending' ? 'Pending' :
                     quotation.status === 'received' ? 'Processing' :
                     quotation.status === 'confirmed' ? 'Confirmed' :
                     quotation.status === 'shipped' ? 'Shipped' :
                     quotation.status === 'delivered' ? 'Delivered' : 'Unknown'}
                  </span>
                </div>
              </div>

              {/* Items */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-900 mb-3">Items Ordered:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {quotation.items.map(item => (
                    <div key={item.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 object-cover rounded-md"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                        <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quotation Response */}
              {quotation.response && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <h4 className="text-sm font-medium text-blue-900 mb-2">Quotation Response:</h4>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Final Price:</span> ${quotation.response.finalPrice.toFixed(2)}</p>
                    <p><span className="font-medium">Estimated Delivery:</span> {quotation.response.estimatedDelivery}</p>
                    <p><span className="font-medium">Notes:</span> {quotation.response.notes}</p>
                  </div>
                  
                  {quotation.status === 'received' && (
                    <button
                      onClick={() => confirmQuotation(quotation.id)}
                      className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
                    >
                      Confirm & Proceed with Order
                    </button>
                  )}
                </div>
              )}

              {/* Status Messages */}
              {quotation.status === 'pending' && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-yellow-800">
                    Your quotation is being reviewed. We'll get back to you soon with pricing details.
                  </p>
                </div>
              )}

              {quotation.status === 'confirmed' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-800">
                    Order confirmed! Your items are being prepared for shipment.
                  </p>
                </div>
              )}

              {quotation.status === 'shipped' && (
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <p className="text-purple-800">
                    Your order has been shipped! You should receive it within the estimated delivery time.
                  </p>
                </div>
              )}

              {quotation.status === 'delivered' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-800">
                    Order delivered successfully! Thank you for your business.
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard; 