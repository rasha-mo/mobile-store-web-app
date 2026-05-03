import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

const Profile: React.FC = () => {
    const navigate = useNavigate();
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');

    const handleLogin = () => {
        if (email && password) {
            alert(`🎮 Welcome to BetMGM, ${email}! Game on! 🎰`);
            navigate('/');
        } else {
            alert('Please enter email and password');
        }
    };

    const handleSignUp = () => {
        if (email && password && username) {
            alert(`🎉 Account created! Welcome ${username}! Start betting now! 🚀`);
            navigate('/');
        } else {
            alert('Please fill all fields');
        }
    };

    return (
        <section className="profile-page">
            <div className="auth-container">
                <div className="auth-box">
                    <div className="auth-header">
                        <h1>BetMGM</h1>
                        <p className="auth-subtitle">Game. Win. Repeat.</p>
                    </div>

                    <div className="auth-tabs">
                        <button 
                            className={`auth-tab ${!isSignUp ? 'active' : ''}`}
                            onClick={() => setIsSignUp(false)}
                        >
                            Sign In
                        </button>
                        <button 
                            className={`auth-tab ${isSignUp ? 'active' : ''}`}
                            onClick={() => setIsSignUp(true)}
                        >
                            Sign Up
                        </button>
                    </div>

                    <form className="auth-form" onSubmit={(e) => { e.preventDefault(); isSignUp ? handleSignUp() : handleLogin(); }}>
                        {isSignUp && (
                            <div className="form-group">
                                <label>Username</label>
                                <input 
                                    type="text" 
                                    placeholder="Enter your username"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                />
                            </div>
                        )}
                        <div className="form-group">
                            <label>Email</label>
                            <input 
                                type="email" 
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <input 
                                type="password" 
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <button type="submit" className="auth-submit">
                            {isSignUp ? '🎮 Create Account' : '🔓 Sign In'}
                        </button>
                    </form>

                    <div className="auth-footer">
                        <p>First time here? No problem, just {isSignUp ? 'sign in below' : 'sign up above'}</p>
                        <div className="social-login">
                            <button className="social-btn" type="button">🔵 Bitcoin</button>
                            <button className="social-btn" type="button">💳 Card</button>
                        </div>
                    </div>
                </div>

                <div className="auth-promo">
                    <h2>Welcome to BetMGM! 🎰</h2>
                    <ul className="promo-list">
                        <li>✨ 1000+ games</li>
                        <li>🔐 Secure crypto betting</li>
                        <li>⚡ Instant withdrawals</li>
                        <li>👥 Community rewards</li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default Profile;
