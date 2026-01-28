import React, { useState, useEffect } from 'react';
import { ShoppingBag, Plus, X, Edit2, Trash2, LogIn, LogOut } from 'lucide-react';

export default function ShopApp() {
  const [products, setProducts] = useState([]);
  const [isOwner, setIsOwner] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [ownerPassword, setOwnerPassword] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  
  const [newProduct, setNewProduct] = useState({
    image: '',
    description: '',
    price: ''
  });

  // Load from localStorage on mount
  useEffect(() => {
    const savedProducts = localStorage.getItem('products');
    const savedWhatsapp = localStorage.getItem('whatsappNumber');
    if (savedProducts) setProducts(JSON.parse(savedProducts));
    if (savedWhatsapp) setWhatsappNumber(savedWhatsapp);
  }, []);

  // Save to localStorage when products change
  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    if (whatsappNumber) {
      localStorage.setItem('whatsappNumber', whatsappNumber);
    }
  }, [whatsappNumber]);

  const handleLogin = () => {
    // Simple password check (in production, use proper authentication)
    if (ownerPassword === 'owner123') {
      setIsOwner(true);
      setShowLoginModal(false);
      setOwnerPassword('');
    } else {
      alert('Invalid password');
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProduct({ ...newProduct, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddProduct = () => {
    if (!newProduct.image || !newProduct.description) {
      alert('Please add both image and description');
      return;
    }

    if (editingProduct) {
      setProducts(products.map(p => 
        p.id === editingProduct.id ? { ...newProduct, id: p.id } : p
      ));
      setEditingProduct(null);
    } else {
      setProducts([...products, { ...newProduct, id: Date.now() }]);
    }

    setNewProduct({ image: '', description: '', price: '' });
    setShowAddModal(false);
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setNewProduct(product);
    setShowAddModal(true);
  };

  const handlePurchase = (product) => {
    const message = `Hi! I'm interested in purchasing: ${product.description}${product.price ? ` - ${product.price}` : ''}`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ShoppingBag className="text-purple-600" size={32} />
            <h1 className="text-2xl font-bold text-gray-800">My Shop</h1>
          </div>
          
          {!isOwner ? (
            <button
              onClick={() => setShowLoginModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
            >
              <LogIn size={20} />
              Owner Login
            </button>
          ) : (
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setEditingProduct(null);
                  setNewProduct({ image: '', description: '', price: '' });
                  setShowAddModal(true);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                <Plus size={20} />
                Add Product
              </button>
              <button
                onClick={() => setIsOwner(false)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
              >
                <LogOut size={20} />
                Logout
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {products.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag size={64} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-2xl font-semibold text-gray-600 mb-2">No Products Yet</h2>
            <p className="text-gray-500">
              {isOwner ? 'Click "Add Product" to start adding items' : 'Check back soon for new products!'}
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition hover:scale-[1.02]"
              >
                <div className="md:flex">
                  {/* Image */}
                  <div className="md:w-1/2">
                    <img
                      src={product.image}
                      alt={product.description}
                      className="w-full h-64 md:h-full object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="md:w-1/2 p-6 flex flex-col justify-between">
                    <div>
                      <p className="text-gray-700 text-lg mb-4 leading-relaxed">
                        {product.description}
                      </p>
                      {product.price && (
                        <p className="text-2xl font-bold text-purple-600 mb-4">
                          {product.price}
                        </p>
                      )}
                    </div>

                    <div className="flex gap-3">
                      {!isOwner ? (
                        <button
                          onClick={() => handlePurchase(product)}
                          className="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-xl transition transform hover:scale-105 flex items-center justify-center gap-2"
                        >
                          <ShoppingBag size={20} />
                          Purchase via WhatsApp
                        </button>
                      ) : (
                        <>
                          <button
                            onClick={() => handleEditProduct(product)}
                            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-xl transition flex items-center justify-center gap-2"
                          >
                            <Edit2 size={18} />
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-xl transition flex items-center justify-center gap-2"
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
            ))}
          </div>
        )}
      </main>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Owner Login</h2>
              <button onClick={() => setShowLoginModal(false)}>
                <X className="text-gray-500 hover:text-gray-700" />
              </button>
            </div>

            <input
              type="password"
              placeholder="Enter password"
              value={ownerPassword}
              onChange={(e) => setOwnerPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <p className="text-sm text-gray-500 mb-4">
              Demo password: <code className="bg-gray-100 px-2 py-1 rounded">owner123</code>
            </p>

            <button
              onClick={handleLogin}
              className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition font-semibold"
            >
              Login
            </button>
          </div>
        </div>
      )}

      {/* Add/Edit Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full my-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button onClick={() => {
                setShowAddModal(false);
                setEditingProduct(null);
                setNewProduct({ image: '', description: '', price: '' });
              }}>
                <X className="text-gray-500 hover:text-gray-700" />
              </button>
            </div>

            {/* WhatsApp Number (shown only if not set) */}
            {!whatsappNumber && (
              <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  WhatsApp Number (with country code, no +)
                </label>
                <input
                  type="text"
                  placeholder="e.g., 1234567890"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <p className="text-xs text-gray-500 mt-1">
                  This will be used for all purchase inquiries
                </p>
              </div>
            )}

            <div className="space-y-6">
              {/* Image Upload */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Product Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                {newProduct.image && (
                  <img
                    src={newProduct.image}
                    alt="Preview"
                    className="mt-4 w-full h-48 object-cover rounded-lg"
                  />
                )}
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  placeholder="Enter product description"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 h-32"
                />
              </div>

              {/* Price (Optional) */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Price (Optional)
                </label>
                <input
                  type="text"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                  placeholder="e.g., $99.99"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <button
                onClick={handleAddProduct}
                className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition font-semibold"
              >
                {editingProduct ? 'Update Product' : 'Add Product'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}