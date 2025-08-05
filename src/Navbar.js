// src/Navbar.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.className = darkMode ? 'dark' : 'light';
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className="navbar">
      <div className="logo">One<span>Click</span></div>
      <div className="nav-links">
        <a href="#">Product ▾</a>
        <a href="#">Solutions ▾</a>
        <a href="#">Pricing</a>
        <a href="#">Customers</a>
        <a href="#">Features ▾</a>
        <a href="#">Resources ▾</a>
      </div>
      <div className="auth-buttons">
        <button className="theme-toggle" onClick={toggleTheme}>
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
        <button className="login" onClick={() => navigate('/login')}>Login</button>
        <button className="signup" onClick={() => navigate('/signup')}>Sign Up</button>
      </div>
    </div>
  );
};

export default Navbar;
