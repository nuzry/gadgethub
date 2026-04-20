
import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing user session
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (customerEmail, customerPassword) => {
    setIsLoading(true);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || process.env.VITE_API_URL;
      const response = await axios.post(`${apiUrl}/api/Auth/Login`, {
        customerEmail,
        customerPassword
      });
      if ((response.status === 200 || response.status === 201) && response.data) {
        // Assuming response.data contains { customerId, ... }
        const userData = response.data;
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        if (userData.customerId) {
          localStorage.setItem('customerId', userData.customerId);
        }
        setIsLoading(false);
        return true;
      } else {
        setIsLoading(false);
        return false;
      }
    } catch (error) {
      setIsLoading(false);
      return false;
    }
  };

  const register = async (customerName, customerEmail, customerAddress, customerPhone, customerPassword) => {
    setIsLoading(true);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || process.env.VITE_API_URL;
      const response = await axios.post(`${apiUrl}/api/Auth/Register`, {
        customerName,
        customerEmail,
        customerAddress,
        customerPhone,
        customerPassword
      });
      if (response.status === 200 || response.status === 201) {
        // You may want to adjust this depending on your backend response
        const userData = response.data;
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        setIsLoading(false);
        return true;
      } else {
        setIsLoading(false);
        return false;
      }
    } catch (error) {
      setIsLoading(false);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}; 