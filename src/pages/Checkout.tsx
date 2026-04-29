import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Checkout.css';

const Checkout: React.FC = () => {
    const navigate = useNavigate();
    const { cart, getTotal, clearCart } = useCart();
    const [paymentMethod, setPaymentMethod] = useState('credit-card');
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        address: '',
        city: '',
        zip: '',
        cardNumber: '',
        cardExpiry: '',
        cardCVC: '',
    });

    if (cart.length === 0) {
        return (
            <section className="checkout-page">
                <div className="empty-checkout">
                    <p>No items in cart</p>
                    <button onClick={() => navigate('/cart')}>← Back to Cart</button>
                </div>
            </section>
        );
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const orderId = 'ORD-' + Date.now();
        clearCart();
        navigate(`/confirmation/${orderId}`);
    };

    const total = getTotal() * 1.08;

    return (
        <section className="checkout-page">
            <div className="checkout-header">
                <h1 className="checkout-title">Checkout</h1>
            </div>

            <div className="checkout-container">
                <div className="checkout-form">
                    <form onSubmit={handleSubmit}>
                        <div className="form-section">
                            <h3 className="section-title">📍 Shipping Information</h3>
                            <div className="form-group-row">
                                <div className="form-group">
                                    <label>First Name</label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        required
                                        value={formData.firstName}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Last Name</label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        required
                                        value={formData.lastName}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-group">
                                <label>Address</label>
                                <input
                                    type="text"
                                    name="address"
                                    required
                                    value={formData.address}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-group-row">
                                <div className="form-group">
                                    <label>City</label>
                                    <input
                                        type="text"
                                        name="city"
                                        required
                                        value={formData.city}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>ZIP Code</label>
                                    <input
                                        type="text"
                                        name="zip"
                                        required
                                        value={formData.zip}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="form-section">
                            <h3 className="section-title">💳 Payment Method</h3>
                            <div className="payment-methods">
                                <label className="payment-option">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="credit-card"
                                        checked={paymentMethod === 'credit-card'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                    />
                                    <span className="payment-label">💳 Credit Card</span>
                                </label>
                                <label className="payment-option">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="debit-card"
                                        checked={paymentMethod === 'debit-card'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                    />
                                    <span className="payment-label">🏧 Debit Card</span>
                                </label>
                                <label className="payment-option">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="paypal"
                                        checked={paymentMethod === 'paypal'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                    />
                                    <span className="payment-label">🅿️ PayPal</span>
                                </label>
                                <label className="payment-option">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="apple-pay"
                                        checked={paymentMethod === 'apple-pay'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                    />
                                    <span className="payment-label">🍎 Apple Pay</span>
                                </label>
                                <label className="payment-option">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="google-pay"
                                        checked={paymentMethod === 'google-pay'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                    />
                                    <span className="payment-label">🔵 Google Pay</span>
                                </label>
                            </div>
                        </div>

                        {(paymentMethod === 'credit-card' || paymentMethod === 'debit-card') && (
                            <div className="form-section">
                                <h3 className="section-title">Card Details</h3>
                                <div className="form-group">
                                    <label>Card Number</label>
                                    <input
                                        type="text"
                                        name="cardNumber"
                                        placeholder="1234 5678 9012 3456"
                                        required
                                        value={formData.cardNumber}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-group-row">
                                    <div className="form-group">
                                        <label>Expiry (MM/YY)</label>
                                        <input
                                            type="text"
                                            name="cardExpiry"
                                            placeholder="12/25"
                                            required
                                            value={formData.cardExpiry}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>CVC</label>
                                        <input
                                            type="text"
                                            name="cardCVC"
                                            placeholder="123"
                                            required
                                            value={formData.cardCVC}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {paymentMethod === 'paypal' && (
                            <div className="form-section payment-info">
                                <p>🌐 You will be redirected to PayPal to complete your payment securely.</p>
                            </div>
                        )}

                        {paymentMethod === 'apple-pay' && (
                            <div className="form-section payment-info">
                                <p>🍎 Apple Pay will be processed through your Apple Wallet.</p>
                            </div>
                        )}

                        {paymentMethod === 'google-pay' && (
                            <div className="form-section payment-info">
                                <p>🔵 Google Pay will securely process your payment.</p>
                            </div>
                        )}

                        <button type="submit" className="submit-btn">
                            Place Order - ${total.toFixed(2)}
                        </button>
                    </form>
                </div>

                <div className="checkout-summary">
                    <h3>📦 Order Summary</h3>
                    <div className="summary-items">
                        {cart.map(item => (
                            <div key={item.id} className="summary-item">
                                <div className="summary-item-info">
                                    <p className="summary-item-name">{item.name}</p>
                                    <p className="summary-item-qty">x{item.quantity}</p>
                                </div>
                                <p className="summary-item-price">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </p>
                            </div>
                        ))}
                    </div>
                    <div className="summary-divider"></div>
                    <div className="summary-details">
                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>${getTotal().toFixed(2)}</span>
                        </div>
                        <div className="summary-row">
                            <span>Tax (8%)</span>
                            <span>${(getTotal() * 0.08).toFixed(2)}</span>
                        </div>
                    </div>
                    <div className="summary-divider"></div>
                    <div className="summary-total-row">
                        <span>Total</span>
                        <span className="total-amount">${total.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Checkout;
