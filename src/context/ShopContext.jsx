import React, { createContext, useContext, useState, useEffect } from 'react';

// Create Context
const ShopContext = createContext();

// Custom hook to use the context
export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within ShopProvider');
  }
  return context;
};

// Provider Component
export const ShopProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [isOwner, setIsOwner] = useState(false);
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [businessName, setBusinessName] = useState('My Shop');

  // Load data from localStorage on mount
  useEffect(() => {
    const savedProducts = localStorage.getItem('products');
    const savedWhatsapp = localStorage.getItem('whatsappNumber');
    const savedBusinessName = localStorage.getItem('businessName');
    
    if (savedProducts) {
      try {
        setProducts(JSON.parse(savedProducts));
      } catch (error) {
        console.error('Error loading products:', error);
      }
    }
    
    if (savedWhatsapp) setWhatsappNumber(savedWhatsapp);
    if (savedBusinessName) setBusinessName(savedBusinessName);
  }, []);

  // Save products to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  // Save whatsapp number
  useEffect(() => {
    if (whatsappNumber) {
      localStorage.setItem('whatsappNumber', whatsappNumber);
    }
  }, [whatsappNumber]);

  // Save business name
  useEffect(() => {
    if (businessName) {
      localStorage.setItem('businessName', businessName);
    }
  }, [businessName]);

  // Add a new product
  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    setProducts([...products, newProduct]);
  };

  // Update existing product
  const updateProduct = (id, updatedProduct) => {
    setProducts(products.map(p => 
      p.id === id ? { ...updatedProduct, id, createdAt: p.createdAt } : p
    ));
  };

  // Delete a product
  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  // Owner login
  const login = (password) => {
    // Simple password check (in production use proper authentication)
    if (password === 'owner123') {
      setIsOwner(true);
      return true;
    }
    return false;
  };

  // Owner logout
  const logout = () => {
    setIsOwner(false);
  };

  // Get WhatsApp purchase link
  const getWhatsAppLink = (product) => {
    if (!whatsappNumber) return null;
    
    const message = `Hi! I'm interested in purchasing: ${product.description}${
      product.price ? ` - Price: ${product.price}` : ''
    }`;
    
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  const value = {
    // State
    products,
    isOwner,
    whatsappNumber,
    businessName,
    
    // Actions
    addProduct,
    updateProduct,
    deleteProduct,
    login,
    logout,
    setWhatsappNumber,
    setBusinessName,
    getWhatsAppLink
  };

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
};