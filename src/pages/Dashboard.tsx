import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard: React.FC = () => {
    const navigate = useNavigate();

    return (
        <main className="dashboard">
            <section className="hero">
                <div className="hero-content">
                    <h1 className="hero-title">Welcome to Talan Shop</h1>
                    <p className="hero-subtitle">Premium Tech Devices & Accessories</p>
                    <button 
                        className="cta-button"
                        onClick={() => navigate('/products')}
                    >
                        Start Shopping →
                    </button>
                </div>
            </section>

            <section className="features">
                <div className="features-container">
                    <div className="feature-card">
                        <div className="feature-icon">📦</div>
                        <h3 className="feature-title">8+ Products</h3>
                        <p className="feature-desc">Curated collection</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🚚</div>
                        <h3 className="feature-title">Fast Delivery</h3>
                        <p className="feature-desc">3-5 business days</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">💳</div>
                        <h3 className="feature-title">Secure Payment</h3>
                        <p className="feature-desc">Multiple methods</p>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Dashboard;