import React, { useState } from 'react';
import { Mail, Lock, User, Eye, EyeOff, Compass, ArrowRight } from 'lucide-react';

export default function LoginPage({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('wl_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      localStorage.setItem('wl_auth', JSON.stringify({ name: user.name, email: user.email }));
      onNavigate('#/');
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&auto=format)' }} />
      <div className="auth-overlay" />
      <div className="auth-card">
        <div className="auth-logo" onClick={() => onNavigate('#/')}>
          <Compass size={28} /> <span>Wanderlust</span>
        </div>
        <h2>Welcome Back</h2>
        <p className="auth-subtitle">Sign in to access your travel plans</p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleLogin}>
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
          <button type="submit" className="auth-btn">
            Sign In <ArrowRight size={16} />
          </button>
        </form>

        <div className="auth-divider"><span>or</span></div>

        <div className="auth-footer">
          Don't have an account?{' '}
          <a href="#/register" onClick={e => { e.preventDefault(); onNavigate('#/register'); }}>Create one</a>
        </div>
      </div>
    </div>
  );
}
