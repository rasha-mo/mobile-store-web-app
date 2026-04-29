import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart: React.FC = () => {
    const navigate = useNavigate();
    const { cart, removeFromCart, updateQuantity, getTotal } = useCart();

    if (cart.length === 0) {
        return (
            <section className="cart-page">
                <div className="empty-state">
                    <div className="empty-icon">🛒</div>
                    <h2>Your cart is empty</h2>
                    <p>Add some items to get started!</p>
                    <button 
                        className="shop-btn"
                        onClick={() => navigate('/products')}
                    >
                        Continue Shopping
                    </button>
                </div>
            </section>
        );
    }

    const subtotal = getTotal();
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    return (
        <section className="cart-page">
            <div className="cart-header">
                <h1 className="cart-title">Shopping Cart</h1>
                <p className="cart-count">{cart.length} items</p>
            </div>

            <div className="cart-container">
                <div className="cart-items">
                    {cart.map(item => (
                        <div key={item.id} className="cart-item">
                            <div className="item-image">
                                {item.image}
                            </div>
                            <div className="item-details">
                                <h3 className="item-name">{item.name}</h3>
                                <p className="item-category">{item.category}</p>
                                <p className="item-price">${item.price}</p>
                            </div>
                            <div className="item-quantity">
                                <button 
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    className="qty-btn"
                                >
                                    −
                                </button>
                                <span className="qty-value">{item.quantity}</span>
                                <button 
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    className="qty-btn"
                                >
                                    +
                                </button>
                            </div>
                            <div className="item-subtotal">
                                ${(item.price * item.quantity).toFixed(2)}
                            </div>
                            <button 
                                onClick={() => removeFromCart(item.id)}
                                className="remove-btn"
                            >
                                ✕
                            </button>
                        </div>
                    ))}
                </div>

                <div className="cart-summary">
                    <h3>Order Summary</h3>
                    <div className="summary-row">
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="summary-row">
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>
                    <div className="summary-row">
                        <span>Tax</span>
                        <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="summary-divider"></div>
                    <div className="summary-row total">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <button 
                        className="checkout-btn"
                        onClick={() => navigate('/checkout')}
                    >
                        Proceed to Checkout →
                    </button>
                    <button 
                        className="continue-shopping-btn"
                        onClick={() => navigate('/products')}
                    >
                        Continue Shopping
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Cart;
