import React, { useState } from 'react';
import { ShoppingBag, Edit2, Trash2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import AddProductModal from './AddProductModal';
import '../styles/productCard.css';

const ProductCard = ({ product }) => {
  const { isOwner, deleteProduct, getWhatsAppLink } = useShop();
  const [showEditModal, setShowEditModal] = useState(false);

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteProduct(product.id);
    }
  };

  const handlePurchase = () => {
    const link = getWhatsAppLink(product);
    if (link) {
      window.open(link, '_blank');
    } else {
      alert('WhatsApp number not configured. Please contact the owner.');
    }
  };

  return (
    <>
      <div className="product-card">
        <div className="product-card-content">
          {/* Image Section */}
          <div className="product-image-section">
            <img
              src={product.image}
              alt={product.description}
              className="product-image"
            />
          </div>

          {/* Details Section */}
          <div className="product-details-section">
            <div className="product-info">
              <p className="product-description">
                {product.description}
              </p>
              
              {product.price && (
                <p className="product-price">
                  {product.price}
                </p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="product-actions">
              {!isOwner ? (
                <button
                  onClick={handlePurchase}
                  className="btn btn-purchase"
                >
                  <ShoppingBag size={20} />
                  Purchase via WhatsApp
                </button>
              ) : (
                <>
                  <button
                    onClick={() => setShowEditModal(true)}
                    className="btn btn-edit"
                  >
                    <Edit2 size={18} />
                    Edit
                  </button>
                  <button
                    onClick={handleDelete}
                    className="btn btn-delete"
                  >
                    <Trash2 size={18} />
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {showEditModal && (
        <AddProductModal
          product={product}
          onClose={() => setShowEditModal(false)}
        />
      )}
    </>
  );
};

export default ProductCard;