import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import AuthForm from './components/AuthForm';
import Navbar from './components/Navbar';
import Home from './components/Home';
import ProductCatalog from './components/ProductCatalog';
import Cart from './components/Cart';
import Dashboard from './components/Dashboard';
import CustomerQuotations from './components/CustomerQuotations';
import History from './components/History';
import Blog from './components/Blog';
import About from './components/About';
import CustomerProfile from './components/CustomerProfile';

const AppContent = () => {
  const { user, isLoading } = useAuth();
  const [currentPage, setCurrentPage] = useState('home');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthForm onSuccess={() => {}} />;
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'products':
        return <ProductCatalog />;
      case 'cart':
        return <Cart />;
      case 'dashboard':
        return <Dashboard />;
      case 'profile':
        return <CustomerProfile onBack={() => setCurrentPage('dashboard')} />;
      case 'quotations':
        return <CustomerQuotations />;
      case 'history':
        return <History />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar currentPage={currentPage} onPageChange={setCurrentPage} />
      <main>
        {renderCurrentPage()}
      </main>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}

export default App; 