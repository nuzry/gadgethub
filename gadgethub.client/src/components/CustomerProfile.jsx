import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import { User, Mail, Calendar, Camera, Save, Edit3, ArrowLeft } from 'lucide-react';

const CustomerProfile = ({ onBack }) => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    customerAddress: '',
  });
  const [loading, setLoading] = useState(true);
  const [previewImage, setPreviewImage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user?.customerId) return;
      setLoading(true);
      try {
        const apiUrl = import.meta.env.VITE_API_URL || process.env.VITE_API_URL;
        const response = await axios.get(`${apiUrl}/api/Auth/GetCustomerByID${user.customerId}`);
        setProfileData(response.data);
      } catch (err) {
        // handle error
      }
      setLoading(false);
    };
    fetchProfile();
  }, [user]);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result;
        setPreviewImage(result);
        setProfileData(prev => ({
          ...prev,
          profileImage: result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    if (!user?.customerId) return;
    try {
      const apiUrl = import.meta.env.VITE_API_URL || process.env.VITE_API_URL;
      // Fetch the current customer to get the password (since it's not editable)
      let customerPassword = '';
      try {
        const getRes = await axios.get(`${apiUrl}/api/Auth/GetCustomerByID${user.customerId}`);
        customerPassword = getRes.data.customerPassword || '';
      } catch {}
      const payload = {
        customerName: profileData.customerName,
        customerEmail: profileData.customerEmail,
        customerAddress: profileData.customerAddress,
        customerPhone: profileData.customerPhone,
        customerPassword: customerPassword
      };
      await axios.put(`${apiUrl}/api/Auth/UpdateCustomer${user.customerId}`, payload);
      setIsEditing(false);
      // Show success message
      const successMessage = document.createElement('div');
      successMessage.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-in slide-in-from-right duration-300';
      successMessage.textContent = 'Profile updated successfully!';
      document.body.appendChild(successMessage);
      setTimeout(() => {
        successMessage.remove();
      }, 3000);
    } catch (err) {
      // Show error message
      const errorMessage = document.createElement('div');
      errorMessage.className = 'fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-in slide-in-from-right duration-300';
      errorMessage.textContent = 'Failed to update profile!';
      document.body.appendChild(errorMessage);
      setTimeout(() => {
        errorMessage.remove();
      }, 3000);
    }
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 animate-in slide-in-from-top duration-500">
          <button
            onClick={onBack}
            className="flex items-center text-gray-600 hover:text-gray-800 mb-4 transition-colors group"
          >
            <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Dashboard
          </button>
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900 text-center flex-1">Customer Profile</h1>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 transform hover:scale-105 ml-4"
            >
              <Edit3 className="h-4 w-4" />
              <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="bg-white rounded-xl shadow-lg p-6 animate-in slide-in-from-right duration-500 delay-200 w-full max-w-xl">
            <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">Personal Information</h3>
            <div className="flex flex-col gap-6">
              {loading ? (
                <div className="text-center text-gray-500">Loading...</div>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="customerName"
                        value={profileData.customerName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                      />
                    ) : (
                      <div className="w-full px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
                        {profileData.customerName}
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    {isEditing ? (
                      <input
                        type="email"
                        name="customerEmail"
                        value={profileData.customerEmail}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                      />
                    ) : (
                      <div className="w-full px-4 py-3 bg-gray-50 rounded-lg text-gray-900 flex items-center">
                        <Mail className="h-4 w-4 text-gray-400 mr-2" />
                        {profileData.customerEmail}
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                    {isEditing ? (
                      <input
                        type="tel"
                        name="customerPhone"
                        value={profileData.customerPhone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                      />
                    ) : (
                      <div className="w-full px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
                        {profileData.customerPhone}
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                    {isEditing ? (
                      <textarea
                        name="customerAddress"
                        value={profileData.customerAddress}
                        onChange={handleInputChange}
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 resize-none"
                      />
                    ) : (
                      <div className="w-full px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
                        {profileData.customerAddress}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
            {isEditing && (
              <div className="mt-8 flex justify-end space-x-4 animate-in fade-in duration-300">
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-all duration-200 transform hover:scale-105"
                >
                  <Save className="h-4 w-4" />
                  <span>Save Changes</span>
                </button>
              </div>

            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomerProfile; 