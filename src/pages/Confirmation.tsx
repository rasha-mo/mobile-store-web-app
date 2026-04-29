import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './Confirmation.css';

const Confirmation: React.FC = () => {
    const navigate = useNavigate();
    const { orderId } = useParams();

    return (
        <section className="confirmation-page">
            <div className="confirmation-container">
                <div className="confirmation-icon">✓</div>
                <h1 className="confirmation-title">Order Confirmed!</h1>
                <p className="confirmation-subtitle">Thank you for your purchase</p>
                
                <div className="order-details">
                    <div className="order-detail-item">
                        <label>Order ID</label>
                        <span className="order-id">{orderId}</span>
                    </div>
                    <div className="order-detail-item">
                        <label>Status</label>
                        <span className="order-status">Processing</span>
                    </div>
                    <div className="order-detail-item">
                        <label>Delivery</label>
                        <span className="order-delivery">3-5 business days</span>
                    </div>
                </div>

                <div className="confirmation-message">
                    <p>An order confirmation has been sent to your email address.</p>
                    <p>You can track your order status from your profile or using your order ID.</p>
                </div>

                <div className="confirmation-actions">
                    <button 
                        className="continue-btn"
                        onClick={() => navigate('/products')}
                    >
                        Continue Shopping
                    </button>
                    <button 
                        className="home-btn"
                        onClick={() => navigate('/')}
                    >
                        Back to Home
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Confirmation;
