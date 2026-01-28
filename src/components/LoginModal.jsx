import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import '../styles/modal.css';

const LoginModal = ({ onClose }) => {
  const { login } = useShop();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    const success = login(password);
    
    if (success) {
      onClose();
      setPassword('');
      setError('');
    } else {
      setError('Invalid password');
      setPassword('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Owner Login</h2>
          <button onClick={onClose} className="modal-close">
            <X size={24} />
          </button>
        </div>

        <div className="modal-body">
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError('');
            }}
            onKeyPress={handleKeyPress}
            className="input-field"
            autoFocus
          />

          {error && (
            <p className="error-message">{error}</p>
          )}

          <p className="info-text">
            Demo password: <code>owner123</code>
          </p>

          <button
            onClick={handleLogin}
            className="btn btn-primary btn-full"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;