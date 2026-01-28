import React from 'react';
import { ShopProvider } from './context/ShopContext';
import Header from './components/Header';
import ProductList from './components/ProductList';
import './styles/index.css';
import './styles/layout.css';

function App() {
  return (
    <ShopProvider>
      <div className="app">
        <Header />
        <main className="main-content">
          <ProductList />
        </main>
      </div>
    </ShopProvider>
  );
}

export default App;