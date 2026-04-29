import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

interface Order {
    id: string;
    date: string;
    total: number;
    status: string;
}

const Profile: React.FC = () => {
    const navigate = useNavigate();
    const [orders] = useState<Order[]>([
        {
            id: 'ORD-001',
            date: '2024-01-15',
            total: 299.99,
            status: 'Delivered',
        },
        {
            id: 'ORD-002',
            date: '2024-01-20',
            total: 149.99,
            status: 'Processing',
        },
    ]);

    return (
        <section className="profile-page">
            <div className="profile-header">
                <h1 className="profile-title">My Profile</h1>
            </div>

            <div className="profile-container">
                <div className="profile-card">
                    <div className="profile-avatar">👤</div>
                    <div className="profile-info">
                        <h2>John Doe</h2>
                        <p>john@example.com</p>
                    </div>
                </div>

                <div className="profile-section">
                    <h3>Personal Information</h3>
                    <div className="info-grid">
                        <div className="info-item">
                            <label>Email</label>
                            <span>john@example.com</span>
                        </div>
                        <div className="info-item">
                            <label>Phone</label>
                            <span>+1 (555) 123-4567</span>
                        </div>
                        <div className="info-item">
                            <label>Address</label>
                            <span>123 Main Street, Apt 4B</span>
                        </div>
                        <div className="info-item">
                            <label>City</label>
                            <span>New York, NY 10001</span>
                        </div>
                    </div>
                </div>

                <div className="profile-section">
                    <h3>Order History</h3>
                    {orders.length > 0 ? (
                        <div className="orders-list">
                            {orders.map(order => (
                                <div key={order.id} className="order-item">
                                    <div className="order-info">
                                        <p className="order-id">{order.id}</p>
                                        <p className="order-date">{order.date}</p>
                                    </div>
                                    <div className="order-status">
                                        <span className={`status-badge ${order.status.toLowerCase()}`}>
                                            {order.status}
                                        </span>
                                    </div>
                                    <div className="order-total">
                                        ${order.total.toFixed(2)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="no-orders">No orders yet. Start shopping!</p>
                    )}
                </div>

                <div className="profile-actions">
                    <button className="btn-edit">Edit Profile</button>
                    <button className="btn-logout" onClick={() => navigate('/')}>
                        Logout
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Profile;
