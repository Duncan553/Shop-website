import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import ProductCard from './ProductCard';
import '../styles/layout.css';

const ProductList = () => {
  const { products, isOwner } = useShop();

  if (products.length === 0) {
    return (
      <div className="empty-state">
        <ShoppingBag size={64} className="empty-icon" />
        <h2 className="empty-title">No Products Yet</h2>
        <p className="empty-text">
          {isOwner 
            ? 'Click "Add Product" to start adding items' 
            : 'Check back soon for new products!'
          }
        </p>
      </div>
    );
  }

  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;