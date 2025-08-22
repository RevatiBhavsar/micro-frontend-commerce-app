import React from 'react';
import ProductList from './components/ProductList';
import './styles/global.css';

const App = () => {
  return (
    <div className="container">
      <header className="header">
        <h2 className="section-title">Products Micro Frontend</h2>
        <p className="section-subtitle">Browse our product catalog</p>
      </header>
      <ProductList />
    </div>
  );
};

export default App;