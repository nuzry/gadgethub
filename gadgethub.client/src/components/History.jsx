import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { History as HistoryIcon, Truck, CheckCircle } from 'lucide-react';

const History = () => {
  const [completedQuotations, setCompletedQuotations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCompletedQuotations = async () => {
      setLoading(true);
      setError(null);
      try {
        const customerId = localStorage.getItem('customerId');
        if (!customerId) throw new Error('No customer ID found. Please log in again.');
        const apiUrl = import.meta.env.VITE_API_URL || process.env.VITE_API_URL;
        
        // First get all quotation requests
        const requestsResponse = await axios.get(`${apiUrl}/api/QuotationRequest/CustomerRequests/${customerId}`);
        const requests = requestsResponse.data;
        
        // Then get final quotations for each request
        const completedQuotations = [];
        for (const request of requests) {
          try {
            const finalResponse = await axios.get(`${apiUrl}/api/FinalQuotation/GetByRequestId/${request.quotationRequestId}`);
            if (finalResponse.data && (finalResponse.data.status === 'shipped' || finalResponse.data.status === 'cancelled')) {
              completedQuotations.push({
                request: request,
                finalQuotation: finalResponse.data
              });
            }
          } catch (err) {
            // Skip if no final quotation found
            continue;
          }
        }
        
        setCompletedQuotations(completedQuotations);
      } catch (err) {
        setError('Failed to load completed quotations.');
      }
      setLoading(false);
    };
    fetchCompletedQuotations();
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center space-x-3 mb-6">
        <HistoryIcon className="h-8 w-8 text-blue-600" />
        <h1 className="text-2xl font-bold text-gray-900">Order History</h1>
      </div>
      
      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Loading order history...</p>
        </div>
      ) : error ? (
        <div className="text-center py-12">
          <p className="text-red-500 text-lg">{error}</p>
        </div>
      ) : completedQuotations.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 animate-in slide-in-from-bottom duration-800">
          <Truck className="h-24 w-24 text-gray-300 mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No completed orders yet</h2>
          <p className="text-gray-600">You haven't received any completed orders yet. Check your quotations section for pending orders.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {completedQuotations
            .sort((a, b) => new Date(b.finalQuotation.shippingDate) - new Date(a.finalQuotation.shippingDate))
            .map(({ request, finalQuotation }) => (
              <CompletedOrderCard 
                key={finalQuotation.finalQuotationId} 
                request={request} 
                finalQuotation={finalQuotation} 
              />
            ))}
        </div>
      )}
    </div>
  );
};

function CompletedOrderCard({ request, finalQuotation }) {
  // Map productId to productPicture from the original request for image preservation
  const productImages = {};
  request.products.forEach(p => {
    productImages[p.productId] = p.productPicture;
  });

  const totalAmount = finalQuotation.products.reduce((sum, p) => sum + (p.price || 0) * (p.stock || 1), 0);
  const isCancelled = finalQuotation.status === 'cancelled';

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 animate-in slide-in-from-bottom duration-800">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            {isCancelled ? (
              <CheckCircle className="h-5 w-5 text-red-500" />
            ) : (
              <Truck className="h-5 w-5 text-purple-500" />
            )}
            <span className="font-semibold text-lg text-gray-900">Order #{finalQuotation.quotationRequestId}</span>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${
            isCancelled 
              ? 'bg-red-100 text-red-800 border-red-200' 
              : 'bg-purple-100 text-purple-800 border-purple-200'
          }`}>
            {isCancelled ? 'Cancelled' : 'Shipped'}
          </span>
        </div>
        <div className="text-right">
          <div className="text-gray-500 text-sm">{isCancelled ? 'Cancelled on' : 'Shipped on'}</div>
          <div className="text-gray-900 font-medium">
            {finalQuotation.shippingDate ? new Date(finalQuotation.shippingDate).toLocaleDateString() : 'N/A'}
          </div>
        </div>
      </div>

      <div className="mb-4">
        <span className="font-medium text-gray-700">{isCancelled ? 'Items Cancelled:' : 'Items Shipped:'}</span>
        <div className="flex flex-wrap gap-4 mt-2">
          {finalQuotation.products.map((p) => (
            <div key={p.productId} className="flex flex-col items-center bg-gray-50 rounded-lg p-4 min-w-[160px] max-w-[180px]">
              <img src={productImages[p.productId]} alt={p.productName} className="w-20 h-20 object-cover rounded mb-2" />
              <span className="font-semibold text-gray-900 text-sm text-center">{p.productName}</span>
              <span className="text-xs text-gray-600 mt-1">Qty: {p.stock}</span>
              <span className="text-xs text-gray-900 mt-1 font-bold">Price: LKR {p.price?.toLocaleString() ?? 'N/A'}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={`border rounded-lg p-4 text-sm mb-4 ${
        isCancelled 
          ? 'bg-red-50 border-red-200 text-red-900' 
          : 'bg-purple-50 border-purple-200 text-purple-900'
      }`}>
        <div className="font-semibold mb-2 flex items-center space-x-2">
          <CheckCircle className="h-4 w-4" />
          <span>Order Details</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <div><span className="font-bold">Total Amount:</span> LKR {totalAmount.toLocaleString()}</div>
          <div><span className="font-bold">Estimated Delivery:</span> {finalQuotation.shippingDate ? new Date(finalQuotation.shippingDate).toLocaleDateString() : 'N/A'}</div>
          <div className="md:col-span-2"><span className="font-bold">Delivery Address:</span> {finalQuotation.shippingAddress || 'N/A'}</div>
        </div>
      </div>

      <div className={`flex items-center space-x-2 font-semibold ${
        isCancelled ? 'text-red-700' : 'text-green-700'
      }`}>
        <CheckCircle className="h-4 w-4" />
        <span>
          {isCancelled 
            ? 'Order has been cancelled by you.' 
            : 'Order has been shipped and is on its way to you!'
          }
        </span>
      </div>
    </div>
  );
}

export default History; 