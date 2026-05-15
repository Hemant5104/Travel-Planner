import React, { useState, useEffect } from 'react';
import { Compass, User, Menu, X, LogIn, LogOut } from 'lucide-react';

import HomePage from './pages/Home';
import DiscoverPage from './pages/Discover';
import ActivitiesPage from './pages/Activities';
import AiPlanner from './pages/AiPlanner';
import TripsPage from './pages/Trips';
import ProfilePage from './pages/Profile';
import HelpPage from './pages/Help';
import AboutPage from './pages/About';
import TestimonialsPage from './pages/Testimonials';
import LoginPage from './pages/Login';
import RegisterPage from './pages/Register';

import './styles/navbar.css';
import './styles/home.css';
import './styles/discover.css';
import './styles/activities.css';
import './styles/planner.css';
import './styles/trips-profile.css';
import './styles/pages.css';
import './styles/auth.css';

function useHash() {
  const [hash, setHash] = useState(window.location.hash || '#/');
  useEffect(() => {
    const h = () => setHash(window.location.hash || '#/');
    window.addEventListener('hashchange', h);
    return () => window.removeEventListener('hashchange', h);
  }, []);
  return hash.split('?')[0];
}

function navigate(hash) {
  window.location.hash = hash;
}

const NAV_ITEMS = [
  { label: 'Discover', hash: '#/discover' },
  { label: 'Activities', hash: '#/activities' },
  { label: 'AI Planner', hash: '#/planner' },
  { label: 'Trips', hash: '#/trips' },
  { label: 'Help', hash: '#/help' },
  { label: 'About', hash: '#/about' },
  { label: 'Testimonials', hash: '#/testimonials' },
];

function Navbar({ currentHash }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [auth, setAuth] = useState(() => {
    try { return JSON.parse(localStorage.getItem('wl_auth')); } catch { return null; }
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Re-check auth on route change
  useEffect(() => {
    try { setAuth(JSON.parse(localStorage.getItem('wl_auth'))); } catch { setAuth(null); }
  }, [currentHash]);

  const isHome = currentHash === '#/' || currentHash === '#';
  const isAuth = currentHash === '#/login' || currentHash === '#/register';
  const cls = 'navbar' + ((scrolled || !isHome) ? ' scrolled' : '');

  if (isAuth) return null; // hide navbar on login/register

  const logout = () => {
    localStorage.removeItem('wl_auth');
    setAuth(null);
    navigate('#/');
  };

  return (
    <>
      <nav className={cls}>
        <div className="nav-logo" onClick={() => navigate('#/')}>
          <Compass size={24} />
          <span>Wanderlust</span>
        </div>

        <div className="nav-pill">
          {NAV_ITEMS.map(n => (
            <a
              key={n.hash}
              href={n.hash}
              className={currentHash === n.hash ? 'active' : ''}
              onClick={e => { e.preventDefault(); navigate(n.hash); }}
            >
              {n.label}
            </a>
          ))}
        </div>

        <div className="nav-right">
          {auth ? (
            <>
              <button className="icon-btn" onClick={() => navigate('#/profile')} title="Profile">
                <User size={18} />
              </button>
              <button className="icon-btn" onClick={logout} title="Logout">
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <button className="icon-btn" onClick={() => navigate('#/login')} title="Login">
              <LogIn size={18} />
            </button>
          )}
          <button className="icon-btn mobile-menu-btn" onClick={() => setMobileOpen(true)}>
            <Menu size={18} />
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="mobile-menu" onClick={() => setMobileOpen(false)}>
          <button className="icon-btn close-mobile"><X size={24} /></button>
          {NAV_ITEMS.map(n => (
            <a key={n.hash} href={n.hash} className={currentHash === n.hash ? 'active' : ''} onClick={() => setMobileOpen(false)}>
              {n.label}
            </a>
          ))}
          {auth ? (
            <>
              <a href="#/profile" onClick={() => setMobileOpen(false)}>Profile</a>
              <a href="#/" onClick={() => { logout(); setMobileOpen(false); }}>Logout</a>
            </>
          ) : (
            <>
              <a href="#/login" onClick={() => setMobileOpen(false)}>Login</a>
              <a href="#/register" onClick={() => setMobileOpen(false)}>Register</a>
            </>
          )}
        </div>
      )}
    </>
  );
}

export default function App() {
  const hash = useHash();

  const renderPage = () => {
    switch (hash) {
      case '#/':
      case '#':
      case '':
        return <HomePage onNavigate={navigate} />;
      case '#/discover':
        return <DiscoverPage onNavigate={navigate} />;
      case '#/activities':
        return <ActivitiesPage />;
      case '#/planner':
        return <AiPlanner />;
      case '#/trips':
        return <TripsPage onNavigate={navigate} />;
      case '#/profile':
        return <ProfilePage />;
      case '#/help':
        return <HelpPage />;
      case '#/about':
        return <AboutPage />;
      case '#/testimonials':
        return <TestimonialsPage />;
      case '#/login':
        return <LoginPage onNavigate={navigate} />;
      case '#/register':
        return <RegisterPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div style={{ width: '100vw', minHeight: '100vh', position: 'relative' }}>
      <Navbar currentHash={hash} />
      <div key={hash} style={{ animation: 'fadeIn 0.5s ease forwards' }}>
        {renderPage()}
      </div>
    </div>
  );
}
