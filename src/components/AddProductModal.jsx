import React, { useState, useEffect } from 'react';
import { X, Upload } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import '../styles/modal.css';

const AddProductModal = ({ product, onClose }) => {
  const { addProduct, updateProduct, whatsappNumber, setWhatsappNumber, businessName, setBusinessName } = useShop();
  const isEditing = !!product;

  const [formData, setFormData] = useState({
    image: '',
    description: '',
    price: ''
  });

  const [tempWhatsapp, setTempWhatsapp] = useState(whatsappNumber);
  const [tempBusinessName, setTempBusinessName] = useState(businessName);
  const [imagePreview, setImagePreview] = useState('');

  // Load product data if editing
  useEffect(() => {
    if (product) {
      setFormData({
        image: product.image,
        description: product.description,
        price: product.price || ''
      });
      setImagePreview(product.image);
    }
  }, [product]);

  // Handle image upload from device (phone/laptop)
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    
    if (file) {
      // Check file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
      }

      // Check file size (limit to 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB');
        return;
      }

      // Convert to base64
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setFormData({ ...formData, image: base64String });
        setImagePreview(base64String);
      };
      reader.onerror = () => {
        alert('Error reading file');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    // Validation
    if (!formData.image) {
      alert('Please upload an image');
      return;
    }

    if (!formData.description.trim()) {
      alert('Please enter a description');
      return;
    }

    // Save WhatsApp number and business name if changed
    if (tempWhatsapp !== whatsappNumber) {
      setWhatsappNumber(tempWhatsapp);
    }

    if (tempBusinessName !== businessName) {
      setBusinessName(tempBusinessName);
    }

    // Add or update product
    if (isEditing) {
      updateProduct(product.id, formData);
    } else {
      addProduct(formData);
    }

    // Close modal
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content modal-large" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">
            {isEditing ? 'Edit Product' : 'Add New Product'}
          </h2>
          <button onClick={onClose} className="modal-close">
            <X size={24} />
          </button>
        </div>

        <div className="modal-body">
          {/* Business Settings (shown only when adding first product) */}
          {!whatsappNumber && (
            <div className="settings-section">
              <label className="input-label">Business Name</label>
              <input
                type="text"
                placeholder="Enter your business name"
                value={tempBusinessName}
                onChange={(e) => setTempBusinessName(e.target.value)}
                className="input-field"
              />

              <label className="input-label">
                WhatsApp Number (with country code)
              </label>
              <input
                type="text"
                placeholder="e.g., 254712345678"
                value={tempWhatsapp}
                onChange={(e) => setTempWhatsapp(e.target.value)}
                className="input-field"
              />
              <p className="info-text">
                Format: Country code + number (no spaces or +)
                <br />
                Example: 254712345678 for Kenya
              </p>
            </div>
          )}

          {/* Image Upload */}
          <div className="form-group">
            <label className="input-label">Product Image *</label>
            <div className="image-upload-section">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="file-input"
                id="image-upload"
              />
              <label htmlFor="image-upload" className="file-label">
                <Upload size={24} />
                <span>Choose Image from Device</span>
              </label>
              
              {imagePreview && (
                <div className="image-preview">
                  <img src={imagePreview} alt="Preview" />
                </div>
              )}
            </div>
            <p className="info-text">
              Upload from your phone gallery or laptop. Max size: 5MB
            </p>
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="input-label">Description *</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe your product..."
              className="textarea-field"
              rows="4"
            />
          </div>

          {/* Price (Optional) */}
          <div className="form-group">
            <label className="input-label">Price (Optional)</label>
            <input
              type="text"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              placeholder="e.g., KSh 1,500 or $50"
              className="input-field"
            />
          </div>

          <button
            onClick={handleSubmit}
            className="btn btn-primary btn-full"
          >
            {isEditing ? 'Update Product' : 'Add Product'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddProductModal;