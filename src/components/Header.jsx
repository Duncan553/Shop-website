import React, { useState } from 'react';
import { ShoppingBag, LogIn, LogOut, Plus } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import LoginModal from './LoginModal';
import AddProductModal from './AddProductModal';
import '../styles/Header.css';

const Header = () => {
  const { isOwner, logout, businessName } = useShop();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <>
      <header className="header">
        <div className="header-container">
          <div className="header-logo">
            <ShoppingBag className="logo-icon" size={32} />
            <h1 className="logo-text">{businessName}</h1>
          </div>
          
          <div className="header-actions">
            {!isOwner ? (
              <button
                onClick={() => setShowLoginModal(true)}
                className="btn btn-primary"
              >
                <LogIn size={20} />
                Owner Login
              </button>
            ) : (
              <>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="btn btn-success"
                >
                  <Plus size={20} />
                  Add Product
                </button>
                <button
                  onClick={logout}
                  className="btn btn-secondary"
                >
                  <LogOut size={20} />
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Modals */}
      {showLoginModal && (
        <LoginModal onClose={() => setShowLoginModal(false)} />
      )}
      
      {showAddModal && (
        <AddProductModal 
          onClose={() => setShowAddModal(false)} 
        />
      )}
    </>
  );
};

export default Header;