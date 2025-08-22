import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import './styles/global.css';

const ProductsApp = React.lazy(() => import('products/App'));
const UsersApp = React.lazy(() => import('users/App'));

const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <nav className="navbar">
        <div className="brand">Micro Frontend Shell</div>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/users">Users</Link>
        </div>
      </nav>
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route 
            path="/products/*" 
            element={
              <Suspense fallback={<div>Loading Products...</div>}>
                <ProductsApp />
              </Suspense>
            } 
          />
          <Route 
            path="/users/*" 
            element={
              <Suspense fallback={<div>Loading Users...</div>}>
                <UsersApp />
              </Suspense>
            } 
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
};

const Home = () => (
  <section className="hero">
    <img src="https://cdn-icons-png.flaticon.com/512/906/906175.png" alt="Micro Frontend Icon" />
    <h1>Micro Frontend Architecture Demo</h1>
    <p className="subheading">
      A modern shell app orchestrating modular micro frontends for scalable development.
    </p>

    <div className="cards">
      <div className="card">
        <img src="https://cdn-icons-png.flaticon.com/512/891/891419.png" alt="Products" width="48" />
        <h3>Products MF</h3>
        <p>Manage product listings, pricing, and availability with seamless integration.</p>
        <Link to="/products" className="btn primary">Explore Products</Link>
      </div>
      <div className="card">
        <img src="https://cdn-icons-png.flaticon.com/512/847/847969.png" alt="Users" width="48" />
        <h3>Users MF</h3>
        <p>Handle user profiles, preferences, and authentication modules.</p>
        <Link to="/users" className="btn primary">Manage Users</Link>
      </div>
    </div>
  </section>
);

export default App;