import React from 'react';
import 'shell-app/src/styles/global.css';

const Header = () => {
  return (
    <header className="navbar">
      <div className="brand">micro-commerce</div>
      <nav className="nav-links">
        <a href="/">Home</a>
        <a href="/products">Products</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </nav>
    </header>
  );
};

export default Header;