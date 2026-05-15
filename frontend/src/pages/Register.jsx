import React, { useState } from 'react';
import { Mail, Lock, User, Eye, EyeOff, Compass, ArrowRight } from 'lucide-react';

export default function RegisterPage({ onNavigate }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = (e) => {
    e.preventDefault();
    if (password !== confirm) { setError('Passwords do not match'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters'); return; }

    const users = JSON.parse(localStorage.getItem('wl_users') || '[]');
    if (users.find(u => u.email === email)) { setError('Email already registered'); return; }

    users.push({ name, email, password });
    localStorage.setItem('wl_users', JSON.stringify(users));
    localStorage.setItem('wl_auth', JSON.stringify({ name, email }));
    localStorage.setItem('wl_profile', JSON.stringify({ name, email }));
    onNavigate('#/');
  };

  return (
    <div className="auth-page">
      <div className="auth-bg" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&auto=format)' }} />
      <div className="auth-overlay" />
      <div className="auth-card">
        <div className="auth-logo" onClick={() => onNavigate('#/')}>
          <Compass size={28} /> <span>Wanderlust</span>
        </div>
        <h2>Create Account</h2>
        <p className="auth-subtitle">Start planning your dream trips today</p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleRegister}>
          <div className="auth-input-group">
            <User size={18} />
            <input type="text" placeholder="Full name" value={name} onChange={e => setName(e.target.value)} required />
          </div>
          <div className="auth-input-group">
            <Mail size={18} />
            <input type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="auth-input-group">
            <Lock size={18} />
            <input type={showPw ? 'text' : 'password'} placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
            <button type="button" className="pw-toggle" onClick={() => setShowPw(!showPw)}>
              {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          <div className="auth-input-group">
            <Lock size={18} />
            <input type={showPw ? 'text' : 'password'} placeholder="Confirm password" value={confirm} onChange={e => setConfirm(e.target.value)} required />
          </div>
          <button type="submit" className="auth-btn">
            Create Account <ArrowRight size={16} />
          </button>
        </form>

        <div className="auth-divider"><span>or</span></div>

        <div className="auth-footer">
          Already have an account?{' '}
          <a href="#/login" onClick={e => { e.preventDefault(); onNavigate('#/login'); }}>Sign in</a>
        </div>
      </div>
    </div>
  );
}
