import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [quotations, setQuotations] = useState([]);

  // Load cart and quotations from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    const savedQuotations = localStorage.getItem('quotations');
    
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
    
    if (savedQuotations) {
      const parsedQuotations = JSON.parse(savedQuotations).map((q) => ({
        ...q,
        createdAt: new Date(q.createdAt)
      }));
      setQuotations(parsedQuotations);
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Save quotations to localStorage
  useEffect(() => {
    localStorage.setItem('quotations', JSON.stringify(quotations));
  }, [quotations]);

  const addToCart = (product) => {
    // Support both old and backend product formats
    const id = product.id || product.productId;
    const name = product.name || product.productName;
    const description = product.description || product.productDescription;
    const image = product.image || product.productPicture;
    // If price is missing, default to 0
    const price = typeof product.price === 'number' ? product.price : (typeof product.productPrice === 'number' ? product.productPrice : 0);

    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [
          ...prevCart,
          {
            id,
            name,
            description,
            image,
            price,
            quantity: 1
          }
        ];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const submitQuotation = () => {
    const quotationId = Date.now().toString();
    const newQuotation = {
      id: quotationId,
      items: [...cart],
      status: 'pending',
      createdAt: new Date(),
      total: getCartTotal()
    };

    setQuotations(prev => [...prev, newQuotation]);
    clearCart();

    // Simulate quotation progression
    setTimeout(() => {
      setQuotations(prev => 
        prev.map(q => 
          q.id === quotationId 
            ? {
                ...q,
                status: 'received',
                response: {
                  finalPrice: q.total * 0.9, // 10% discount
                  estimatedDelivery: '7-10 business days',
                  notes: 'Special discount applied for bulk order'
                }
              }
            : q
        )
      );
    }, 5000);

    return quotationId;
  };

  const confirmQuotation = (quotationId) => {
    setQuotations(prev =>
      prev.map(q =>
        q.id === quotationId ? { ...q, status: 'confirmed' } : q
      )
    );

    // Simulate progress updates
    setTimeout(() => {
      setQuotations(prev =>
        prev.map(q =>
          q.id === quotationId ? { ...q, status: 'shipped' } : q
        )
      );
    }, 3000);

    setTimeout(() => {
      setQuotations(prev =>
        prev.map(q =>
          q.id === quotationId ? { ...q, status: 'delivered' } : q
        )
      );
    }, 8000);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        quotations,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        submitQuotation,
        confirmQuotation,
        getCartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}; 