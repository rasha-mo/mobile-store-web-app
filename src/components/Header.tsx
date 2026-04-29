import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import './Header.css';

const Header: React.FC = () => {
    const { cartItems } = useCart();
    const { isDark, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <header className="header">
            <div className="header-container">
                <Link to="/" className="logo">
                    <span className="logo-icon">🛍️</span>
                    <span className="logo-text">Talan Shop</span>
                </Link>

                <nav className="nav-menu">
                    <Link to="/" className="nav-link">Home</Link>
                    <Link to="/products" className="nav-link">Products</Link>
                    <Link to="/profile" className="nav-link">Profile</Link>
                </nav>

                <div className="header-actions">
                    <button 
                        className="theme-toggle"
                        onClick={toggleTheme}
                        title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                    >
                        {isDark ? '☀️' : '🌙'}
                    </button>
                    <button 
                        className="cart-button"
                        onClick={() => navigate('/cart')}
                    >
                        <span className="cart-icon">🛒</span>
                        {cartCount > 0 && (
                            <span className="cart-badge">{cartCount}</span>
                        )}
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;