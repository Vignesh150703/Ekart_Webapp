import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import AuthPage from './components/AuthPage';
// HomePage will be created next
import HomePage from './components/HomePage';
import CartPage from './components/CartPage';
import { CartProvider } from './components/CartContext';
import UserList from './components/UserList';
import './App.css';

function AppLayout() {
  const location = useLocation();
  const hideNavbar = location.pathname === '/';

  return (
    <div className="min-h-screen bg-gray-100">
      {!hideNavbar && (
        <nav className="bg-white shadow-lg">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex justify-between">
              <div className="flex space-x-7">
                <div>
                  <Link to="/" className="flex items-center py-4">
                    <span className="font-semibold text-gray-500 text-lg">Medical Store</span>
                  </Link>
                </div>
                <div className="hidden md:flex items-center space-x-1">
                  <Link to="/users" className="py-4 px-2 text-gray-500 hover:text-green-500 transition duration-300">Users</Link>
                  <Link to="/products" className="py-4 px-2 text-gray-500 hover:text-green-500 transition duration-300">Products</Link>
                  <Link to="/cart" className="py-4 px-2 text-gray-500 hover:text-green-500 transition duration-300">Cart</Link>
                  <Link to="/orders" className="py-4 px-2 text-gray-500 hover:text-green-500 transition duration-300">Orders</Link>
                </div>
              </div>
            </div>
          </div>
        </nav>
      )}
      <div className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/users" element={<UserList />} />
          <Route path="/" element={<AuthPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <Router>
        <AppLayout />
      </Router>
    </CartProvider>
  );
}

export default App;