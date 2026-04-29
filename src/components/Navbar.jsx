import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

/* eslint-disable @typescript-eslint/explicit-module-boundary-types */

const pageTitles = {
  '/': 'Dashboard',
  '/products': 'Products',
  '/cart': 'Shopping Cart',
  '/checkout': 'Checkout',
  '/confirmation': 'Order Confirmation',
  '/orders': 'Orders',
  '/companies': 'Companies',
  '/categories': 'Categories',
  '/offers': 'Offers',
  '/users': 'Users',
  '/login': 'Login',
};

const searchablePages = [
  { path: '/', label: 'Dashboard', terms: ['home', 'dashboard'] },
  { path: '/products', label: 'Products', terms: ['products', 'shop', 'shopping'] },
  { path: '/cart', label: 'Cart', terms: ['cart', 'shopping cart'] },
  { path: '/checkout', label: 'Checkout', terms: ['checkout', 'payment'] },
  { path: '/orders', label: 'Orders', terms: ['orders', 'order'] },
  { path: '/companies', label: 'Companies', terms: ['companies', 'company'] },
  { path: '/categories', label: 'Categories', terms: ['categories', 'category'] },
  { path: '/offers', label: 'Offers', terms: ['offers', 'offer'] },
  { path: '/users', label: 'Users', terms: ['users', 'user'] },
];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const title = pageTitles[location.pathname] || 'Dashboard';
  const [isLightTheme, setIsLightTheme] = useState(() => {
    const savedTheme = localStorage.getItem('dashboard-theme');
    return savedTheme ? savedTheme === 'light' : true;
  });
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => {
    const savedState = localStorage.getItem('sidebar-collapsed');
    return savedState ? savedState === 'true' : false;
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    if (isLightTheme) {
      document.body.classList.add('light-theme');
      localStorage.setItem('dashboard-theme', 'light');
    } else {
      document.body.classList.remove('light-theme');
      localStorage.setItem('dashboard-theme', 'dark');
    }
  }, [isLightTheme]);

  useEffect(() => {
    if (isSidebarCollapsed) {
      document.body.classList.add('sidebar-collapsed');
      localStorage.setItem('sidebar-collapsed', 'true');
    } else {
      document.body.classList.remove('sidebar-collapsed');
      localStorage.setItem('sidebar-collapsed', 'false');
    }
  }, [isSidebarCollapsed]);

  useEffect(() => {
    setIsSearchOpen(false);
    setSearchQuery('');
  }, [location.pathname]);

  const filteredPages = searchablePages.filter((page) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return false;
    }
    return page.terms.some((term) => term.includes(query));
  });

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const firstMatch = filteredPages[0];
    if (firstMatch) {
      navigate(firstMatch.path);
      return;
    }

    const exactMatch = searchablePages.find((page) =>
      page.terms.some((term) => term === searchQuery.trim().toLowerCase()),
    );
    if (exactMatch) {
      navigate(exactMatch.path);
    }
  };

  const toggleTheme = () => {
    setIsLightTheme((prev) => !prev);
  };

  const toggleSidebar = () => {
    setIsSidebarCollapsed((prev) => !prev);
  };

  return (
    <header className="cyber-navbar ref-topbar" aria-label="Top navigation">
      <div className="cyber-navbar-left ref-topbar-left">
        <button
          className="cyber-icon-button"
          type="button"
          aria-label="Toggle sidebar"
          onClick={toggleSidebar}
          title={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          ☰
        </button>
        <form className="ref-topbar-search-wrap" aria-label="Search" onSubmit={handleSearchSubmit}>
          <span className="ref-topbar-search-icon" aria-hidden="true">⌕</span>
          <input
            className="ref-topbar-search"
            type="search"
            placeholder="Search experiments, data, users..."
            value={searchQuery}
            onFocus={() => setIsSearchOpen(true)}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
          {isSearchOpen && filteredPages.length > 0 ? (
            <div className="ref-topbar-search-results" role="listbox" aria-label="Search results">
              {filteredPages.map((page) => (
                <button
                  key={page.path}
                  type="button"
                  className="ref-topbar-search-result"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => navigate(page.path)}
                >
                  {page.label}
                </button>
              ))}
            </div>
          ) : null}
        </form>
        <div>
          <p className="cyber-navbar-kicker">Control Center</p>
          <h1 className="cyber-navbar-title">{title}</h1>
        </div>
      </div>

      <div className="cyber-navbar-right ref-topbar-right">
        <button
          className="cyber-icon-button"
          type="button"
          aria-label="Toggle light and dark theme"
          onClick={toggleTheme}
          title={isLightTheme ? 'Switch to dark theme' : 'Switch to light theme'}
        >
          {isLightTheme ? '🌙' : '☀'}
        </button>
        <button className="cyber-icon-button" type="button" aria-label="Settings">
          ⚙
        </button>
        <div className="cyber-user-avatar" aria-hidden="true">
          A
        </div>
      </div>
    </header>
  );
};

export default Navbar;
