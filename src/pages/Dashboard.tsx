import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const quickTabs = ['Lobby', 'Originals', 'Slots', 'Live Casino'];
const originals = [
    { title: 'Plinko', icon: '🎯', vibe: 'neon' },
    { title: 'Dice', icon: '🎲', vibe: 'gold' },
    { title: 'Keno', icon: '✨', vibe: 'violet' },
    { title: 'Limbo', icon: '💫', vibe: 'rose' },
];

const sports = [
    { title: 'Live', icon: '🔴', active: true },
    { title: 'Soccer', icon: '⚽' },
    { title: 'Basketball', icon: '🏀' },
    { title: 'Horse Racing', icon: '🏇' },
    { title: 'Tennis', icon: '🎾' },
    { title: 'Rugby', icon: '🏉' },
];

const bets = [
    { player: 'SolidFighter383', game: 'Operation Space', amount: '฿ 0.00000125 btc', multiplier: 'X1.78', payout: '฿ 0.00000256' },
    { player: 'NovaQueen11', game: 'Lucky Wheel', amount: '฿ 0.00000400 btc', multiplier: 'X3.20', payout: '฿ 0.00001280' },
    { player: 'PixelJack44', game: 'Black Diamond', amount: '฿ 0.00000080 btc', multiplier: 'X5.10', payout: '฿ 0.00000408' },
];

const sidebarLinks = [
    { label: 'Home', icon: '🏠', active: true },
    { label: 'Upcoming', icon: '📅', badge: '285' },
    { label: 'Bet Live', icon: '⚡', badge: '38' },
    { label: 'My Bets', icon: '👑', },
    { label: 'MGM Lottery', icon: '🎰' },
    { label: 'Promotions', icon: '🎁' },
    { label: 'Profile', icon: '👤' },
];

const gameCards = [
    { title: 'DOTA 2', emoji: '🎮' },
    { title: 'LoL Worlds', emoji: '🧙' },
];

const Dashboard: React.FC = () => {
    const navigate = useNavigate();
    const [selectedTab, setSelectedTab] = useState(0);
    const [selectedSport, setSelectedSport] = useState('Live');
    const [selectedSegment, setSelectedSegment] = useState<'casino' | 'sports'>('casino');

    const handleSidebarLink = (label: string) => {
        if (label === 'Profile') navigate('/profile');
        else alert(`Navigating to ${label}...`);
    };

    return (
        <main className="casino-dashboard">
            <aside className="casino-sidebar">
                <div className="sidebar-top-row">
                    <button className="icon-button" aria-label="Open menu">☰</button>
                    <div className="sidebar-brand-mini">Token</div>
                </div>

                <div className="token-card">
                    <div className="token-icon">💎</div>
                    <div>
                        <div className="token-value">$ 0.47526</div>
                        <div className="token-change">2.8% ↑</div>
                    </div>
                </div>

                <div className="segment-switcher">
                    <button 
                        className={`segment-button ${selectedSegment === 'casino' ? 'active' : ''}`}
                        onClick={() => setSelectedSegment('casino')}
                    >
                        Casino
                    </button>
                    <button 
                        className={`segment-button ${selectedSegment === 'sports' ? 'active' : ''}`}
                        onClick={() => setSelectedSegment('sports')}
                    >
                        Sports
                    </button>
                </div>

                <nav className="sidebar-nav">
                    {sidebarLinks.map((item) => (
                        <button
                            key={item.label}
                            className={`sidebar-link ${item.active || item.label === 'Home' ? 'active' : ''}`}
                            type="button"
                            onClick={() => handleSidebarLink(item.label)}
                        >
                            <span className="sidebar-link-icon">{item.icon}</span>
                            <span className="sidebar-link-label">{item.label}</span>
                            {item.badge ? <span className="sidebar-badge">{item.badge}</span> : null}
                        </button>
                    ))}
                </nav>

                <div className="sidebar-game-list">
                    {gameCards.map((game) => (
                        <button
                            key={game.title}
                            className="sidebar-game-item"
                            type="button"
                            onClick={() => alert(`Playing ${game.title}! 🎮`)}
                            style={{ border: 'none', background: 'transparent', padding: '0', cursor: 'pointer' }}
                        >
                            <div className="sidebar-game-thumb">{game.emoji}</div>
                            <span>{game.title}</span>
                        </button>
                    ))}
                </div>

                <button className="sidebar-cta" type="button" onClick={() => navigate('/products')}>
                    Buy Crypto
                </button>
            </aside>

            <section className="casino-main">
                <header className="casino-topbar">
                    <div className="brand-lockup">
                        <span className="brand-name">BetMGM</span>
                    </div>

                    <label className="search-pill" aria-label="Search">
                        <span className="search-icon">⌕</span>
                        <input type="text" placeholder="Search" />
                    </label>

                    <div className="auth-actions">
                        <button className="ghost-button" type="button" onClick={() => navigate('/profile')}>
                            Sign In
                        </button>
                        <button className="solid-button" type="button" onClick={() => navigate('/profile')}>
                            Sign Up
                        </button>
                    </div>
                </header>

                <section className="hero-grid">
                    <article className="promo-card slot-promo">
                        <div className="promo-badge">
                            <span>👑</span>
                            <span>Every Week!</span>
                        </div>
                        <div className="promo-copy">
                            <h1>SHFFL LOTTERY JACKPOT!</h1>
                            <button className="arrow-pill" type="button" aria-label="Open jackpot" onClick={() => alert('Opening SHFFL Lottery 🎰')}>›</button>
                        </div>
                        <div className="slot-graphic" aria-hidden="true">
                            <div className="slot-top"></div>
                            <div className="slot-body">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                            <div className="slot-base"></div>
                        </div>
                    </article>

                    <article className="promo-card wheel-promo">
                        <div className="promo-badge">
                            <span>💛</span>
                            <span>Daily Spin!</span>
                        </div>
                        <div className="promo-copy compact-copy">
                            <h2>MOVE THE LINE ON THE CELTICS!</h2>
                            <button className="arrow-pill" type="button" aria-label="Open daily spin" onClick={() => alert('Opening Daily Spin 💫')}>›</button>
                        </div>
                        <p className="promo-note">The More Bets on the Celtics, the Better the Line</p>
                        <div className="wheel-graphic" aria-hidden="true">
                            <div className="wheel-center">
                                <div className="wheel-core"></div>
                            </div>
                        </div>
                    </article>
                </section>

                <div className="tab-row">
                    {quickTabs.map((tab, index) => (
                        <button 
                            key={tab} 
                            className={`tab-chip ${selectedTab === index ? 'active' : ''}`} 
                            type="button"
                            onClick={() => setSelectedTab(index)}
                        >
                            {tab}
                        </button>
                    ))}
                    <button className="more-button" type="button" aria-label="More options" onClick={() => alert('More tabs...')}>⋯</button>
                </div>

                <section className="content-grid">
                    <article className="content-card big-card">
                        <div className="section-head">
                            <h3>Originals</h3>
                            <button className="view-all-button" type="button" onClick={() => alert('Viewing all Originals 🎮')}>View All</button>
                        </div>

                        <div className="card-carousel">
                            {originals.map((item) => (
                                <button 
                                    key={item.title} 
                                    className={`original-card ${item.vibe}`}
                                    type="button"
                                    onClick={() => alert(`Playing ${item.title}!`)}
                                    style={{ cursor: 'pointer', border: 'none', padding: 0 }}
                                >
                                    <div className="original-glow"></div>
                                    <span className="original-icon">{item.icon}</span>
                                </button>
                            ))}
                        </div>

                        <div className="original-labels">
                            {originals.map((item) => (
                                <div key={item.title} className="original-label">
                                    {item.title}
                                </div>
                            ))}
                        </div>
                    </article>

                    <article className="content-card sportsbook-card">
                        <div className="section-head">
                            <h3>Sport Book</h3>
                            <button className="view-all-button" type="button" onClick={() => alert('Viewing all Sports 🏆')}>View All</button>
                        </div>

                        <div className="sports-grid">
                            {sports.map((sport) => (
                                <button
                                    key={sport.title}
                                    className={`sport-pill ${selectedSport === sport.title ? 'active' : ''}`}
                                    type="button"
                                    onClick={() => setSelectedSport(sport.title)}
                                >
                                    <span className="sport-icon">{sport.icon}</span>
                                    <span>{sport.title}</span>
                                </button>
                            ))}
                        </div>
                    </article>
                </section>

                <section className="content-card bets-card">
                    <div className="section-head compact-head">
                        <h3>Latest Bets</h3>
                    </div>

                    <div className="bets-table">
                        <div className="bets-table-head">
                            <span>Player</span>
                            <span>Game</span>
                            <span>Bet Amount</span>
                            <span>Multiplier</span>
                            <span>Payout</span>
                        </div>

                        {bets.map((bet) => (
                            <button
                                key={`${bet.player}-${bet.game}`}
                                className="bets-table-row"
                                type="button"
                                onClick={() => alert(`${bet.player} bet ${bet.amount} on ${bet.game} and won ${bet.payout}! 🎉`)}
                                style={{ border: 'none', background: 'inherit', padding: 'inherit', textAlign: 'inherit', cursor: 'pointer', width: '100%' }}
                            >
                                <div className="player-cell">
                                    <div className="player-avatar">🧑‍🚀</div>
                                    <span>{bet.player}</span>
                                </div>
                                <span>{bet.game}</span>
                                <span>{bet.amount}</span>
                                <span className="highlight-cell">{bet.multiplier}</span>
                                <span>{bet.payout}</span>
                            </button>
                        ))}
                    </div>
                </section>
            </section>
        </main>
    );
};

export default Dashboard;
