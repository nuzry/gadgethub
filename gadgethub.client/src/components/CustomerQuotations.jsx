import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Clock } from 'lucide-react';

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  received: 'bg-blue-100 text-blue-800 border-blue-200',
  confirmed: 'bg-green-100 text-green-800 border-green-200',
};

const statusLabels = {
  pending: 'Pending',
  received: 'Received',
  confirmed: 'Confirmed',
};

const CustomerQuotations = () => {
  const [quotations, setQuotations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchQuotations = async () => {
      setLoading(true);
      setError(null);
      try {
        const customerId = localStorage.getItem('customerId');
        if (!customerId) throw new Error('No customer ID found. Please log in again.');
        const apiUrl = import.meta.env.VITE_API_URL || process.env.VITE_API_URL;
        const response = await axios.get(`${apiUrl}/api/QuotationRequest/CustomerRequests/${customerId}`);
        
        // Filter out quotations that have been shipped or cancelled
        const activeQuotations = [];
        for (const quotation of response.data) {
          try {
            const finalResponse = await axios.get(`${apiUrl}/api/FinalQuotation/GetByRequestId/${quotation.quotationRequestId}`);
            if (!finalResponse.data || (finalResponse.data.status !== 'shipped' && finalResponse.data.status !== 'cancelled')) {
              activeQuotations.push(quotation);
            }
          } catch (err) {
            // If no final quotation found, include it in the list
            activeQuotations.push(quotation);
          }
        }
        
        setQuotations(activeQuotations);
      } catch (err) {
        setError('Failed to load quotations.');
      }
      setLoading(false);
    };
    fetchQuotations();
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Your Quotation Requests</h1>
      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Loading quotations...</p>
        </div>
      ) : error ? (
        <div className="text-center py-12">
          <p className="text-red-500 text-lg">{error}</p>
        </div>
      ) : quotations.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 animate-in slide-in-from-bottom duration-800">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 64 64" className="h-24 w-24 text-gray-300 mb-6">
            <rect x="12" y="16" width="40" height="32" rx="4" stroke="currentColor" strokeWidth="3" fill="none" />
            <path d="M20 24v-4a8 8 0 0 1 8-8h8a8 8 0 0 1 8 8v4" stroke="currentColor" strokeWidth="3" fill="none" />
            <circle cx="32" cy="36" r="6" stroke="currentColor" strokeWidth="3" fill="none" />
            <path d="M28 40c0 2.21 1.79 4 4 4s4-1.79 4-4" stroke="currentColor" strokeWidth="3" fill="none" />
          </svg>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No active quotations</h2>
        </div>
      ) : (
        [...quotations]
          .sort((a, b) => b.quotationRequestId - a.quotationRequestId)
          .map((q) => (
            <QuotationRequestCard key={q.quotationRequestId} quotation={q} />
          ))
      )}
    </div>
  );
};

// Helper component to display each quotation request and its final quotation if available
function QuotationRequestCard({ quotation }) {
  const [finalQuotation, setFinalQuotation] = React.useState(null);
  const [loadingFinal, setLoadingFinal] = React.useState(true);
  const [status, setStatus] = React.useState(null); // confirmed/cancelled
  // Map productId to productPicture from the original request for image preservation
  const productImages = {};
  quotation.products.forEach(p => {
    productImages[p.productId] = p.productPicture;
  });

  React.useEffect(() => {
    const fetchFinalQuotation = async () => {
      setLoadingFinal(true);
      try {
        const apiUrl = import.meta.env.VITE_API_URL || process.env.VITE_API_URL;
        const response = await axios.get(`${apiUrl}/api/FinalQuotation/GetByRequestId/${quotation.quotationRequestId}`);
        if (response.data && response.data.quotationRequestId === quotation.quotationRequestId) {
          setFinalQuotation(response.data);
          setStatus(response.data.status);
        } else {
          setFinalQuotation(null);
        }
      } catch {
        setFinalQuotation(null);
      }
      setLoadingFinal(false);
    };
    fetchFinalQuotation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quotation.quotationRequestId]);

  // Confirm or Decline handlers
  const handleUpdateStatus = async (newStatus) => {
    if (!finalQuotation) return;
    try {
      const apiUrl = import.meta.env.VITE_API_URL || process.env.VITE_API_URL;
      const payload = {
        ...finalQuotation,
        status: newStatus
      };
      await axios.put(`${apiUrl}/api/FinalQuotation/${finalQuotation.finalQuotationId}`, payload);
      setStatus(newStatus);
    } catch (err) {
      alert('Failed to update status. Please try again.');
    }
  };



  // If final quotation is available, show the final quotation UI
  if (!loadingFinal && finalQuotation) {
    // Color theme for progress/status
    let progressColor = 'bg-blue-100 text-blue-800 border-blue-200';
    let progressText = 'Processing';
    let responseDetailClass = 'bg-blue-50 border-blue-200 text-blue-900';
    if (status === 'cancelled') {
      progressColor = 'bg-red-100 text-red-700 border-red-200';
      progressText = 'Cancelled by You';
      responseDetailClass = 'bg-red-50 border-red-200 text-red-700';
    } else if (status === 'confirmed') {
      progressColor = 'bg-green-100 text-green-800 border-green-200';
      progressText = 'Confirmed';
      responseDetailClass = 'bg-green-50 border-green-200 text-green-900';
    }
    return (
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 animate-in slide-in-from-bottom duration-800">
        <div className="flex items-center mb-2">
          <div className="flex items-center space-x-2">
            <Clock className={`h-5 w-5 ${status === 'cancelled' ? 'text-red-500' : status === 'confirmed' ? 'text-green-500' : 'text-blue-500'}`} />
            <span className="font-semibold text-lg text-gray-900">Quotation #{finalQuotation.quotationRequestId}</span>
            <span className={`ml-2 px-3 py-1 rounded-full text-xs font-semibold border ${progressColor}`}>{status === 'cancelled' ? 'Cancelled' : 'Received'}</span>
          </div>
        </div>
        <div className="mb-2">
          <span className="font-medium text-gray-700">Progress:</span>
          <span className={`ml-2 px-3 py-1 rounded-full text-xs font-semibold border ${progressColor}`}>{progressText}</span>
        </div>
        <div className="mb-4">
          <span className="font-medium text-gray-700">Items Ordered:</span>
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
        <div className={`border rounded-lg p-4 text-sm mb-4 ${responseDetailClass}`}>
          <div className="font-semibold mb-2">Quotation Response:</div>
          <div><span className="font-bold">Final Price:</span> LKR {finalQuotation.products.reduce((sum, p) => sum + (p.price || 0) * (p.stock || 1), 0).toLocaleString()}</div>
          <div><span className="font-bold">Estimated Delivery:</span> {finalQuotation.shippingDate ? new Date(finalQuotation.shippingDate).toLocaleDateString() : 'N/A'}</div>
          <div><span className="font-bold">Delivery Address:</span> {finalQuotation.shippingAddress || 'N/A'}</div>
        </div>
        {status !== 'confirmed' && status !== 'cancelled' && (
          <div className="flex gap-4">
            <button
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-all"
              onClick={() => handleUpdateStatus('confirmed')}
            >
              Confirm & Proceed with Order
            </button>
            <button
              className="bg-red-100 hover:bg-red-200 text-red-700 px-6 py-3 rounded-lg font-semibold transition-all border border-red-200"
              onClick={() => handleUpdateStatus('cancelled')}
            >
              Decline
            </button>
          </div>
        )}
        {status === 'confirmed' && (
          <div className="mt-4 text-green-700 font-semibold">Order Confirmed! Thank you for your purchase.</div>
        )}
        {status === 'cancelled' && (
          <div className="mt-4 text-red-700 font-semibold">You have cancelled this quotation.</div>
        )}
      </div>
    );
  }

  // Otherwise, show the original quotation request UI
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 animate-in slide-in-from-bottom duration-800">
      <div className="flex items-center mb-2">
        <div className="flex items-center space-x-2">
          <Clock className="h-5 w-5 text-yellow-500" />
          <span className="font-semibold text-lg text-gray-900">Quotation #{quotation.quotationRequestId}</span>
          <span className={`ml-2 px-3 py-1 rounded-full text-xs font-semibold border ${statusColors[quotation.status?.toLowerCase()] || statusColors['pending']}`}>{statusLabels[quotation.status?.toLowerCase()] || quotation.status}</span>
        </div>
      </div>
      <div className="mb-2">
        <span className="font-medium text-gray-700">Progress:</span>
        <span className={`ml-2 px-3 py-1 rounded-full text-xs font-semibold border ${statusColors[quotation.status?.toLowerCase()] || statusColors['pending']}`}>{statusLabels[quotation.status?.toLowerCase()] || quotation.status}</span>
      </div>
      <div className="mb-4">
        <span className="font-medium text-gray-700">Items Ordered:</span>
        <div className="flex flex-wrap gap-4 mt-2">
          {quotation.products.map((p) => (
            <div key={p.productId} className="flex flex-col items-center bg-gray-50 rounded-lg p-4 min-w-[160px] max-w-[180px]">
              <img src={p.productPicture} alt={p.productName} className="w-20 h-20 object-cover rounded mb-2" />
              <span className="font-semibold text-gray-900 text-sm text-center">{p.productName}</span>
              <span className="text-xs text-gray-600 mt-1">Qty: {p.stock}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-yellow-800 text-sm">
        Your quotation is being reviewed. We'll get back to you soon with pricing details.
      </div>
    </div>
  );
}

export default CustomerQuotations;
