import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/login/login.jsx';
import ForgotPassword from './pages/login/forgotpass.jsx';
import ResetPassword from './pages/login/resetpass.jsx';
import Register from './pages/register/register.jsx';
import Home from './pages/homepage/homepage.jsx';
import Sellers from './pages/seller/seller.jsx';
import Products from './pages/products/products.jsx';
import Package from './pages/package/package.jsx';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/register" element={<Register />} />
          <Route path="/sellers" element={<Sellers />} />
          <Route path="/products" element={<Products />} />
          <Route path="/packages" element={<Package />} />
          
        </Routes>
      </div>
    </Router>
  );
}

export default App;