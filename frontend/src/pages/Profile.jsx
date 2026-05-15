import React, { useState } from 'react';
import { User, Mail, Phone, FileText, Camera } from 'lucide-react';

export default function ProfilePage() {
  const [profile, setProfile] = useState(() => {
    try { return JSON.parse(localStorage.getItem('wl_profile')) || {}; } catch { return {}; }
  });
  const [saved, setSaved] = useState(false);

  const update = (key, val) => setProfile(p => ({ ...p, [key]: val }));
  const save = () => {
    localStorage.setItem('wl_profile', JSON.stringify(profile));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="profile-page">
      <h1>Your Profile</h1>
      <div className="avatar-section">
        <div className="avatar-circle">
          {profile.avatar ? <img src={profile.avatar} alt="avatar" /> : <User size={48} />}
        </div>
        <label className="avatar-upload">
          <Camera size={14} /> Upload Photo
          <input type="file" accept="image/*" style={{ display: 'none' }} onChange={e => {
            const f = e.target.files[0];
            if (f) { const r = new FileReader(); r.onload = ev => update('avatar', ev.target.result); r.readAsDataURL(f); }
          }} />
        </label>
      </div>

      <div className="form-group">
        <label><User size={16} /> Full Name</label>
        <input type="text" placeholder="John Doe" value={profile.name || ''} onChange={e => update('name', e.target.value)} />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Age</label>
          <input type="number" placeholder="25" value={profile.age || ''} onChange={e => update('age', e.target.value)} />
        </div>
        <div className="form-group">
          <label><Phone size={16} /> Mobile</label>
          <input type="tel" placeholder="+91 9876543210" value={profile.phone || ''} onChange={e => update('phone', e.target.value)} />
        </div>
      </div>

      <div className="form-group">
        <label><Mail size={16} /> Email Address</label>
        <input type="email" placeholder="john@example.com" value={profile.email || ''} onChange={e => update('email', e.target.value)} />
      </div>

      <div className="form-group">
        <label><FileText size={16} /> Bio / Travel Interests</label>
        <textarea placeholder="I love exploring ancient temples and trying local food..." value={profile.bio || ''} onChange={e => update('bio', e.target.value)} />
      </div>

      <button className="btn-accent" style={{ width: '100%', justifyContent: 'center' }} onClick={save}>
        {saved ? '✓ Saved!' : 'Save Changes'}
      </button>

      <div className="profile-stats">
        <div className="stat-card">
          <div className="num">{JSON.parse(localStorage.getItem('wl_trips') || '[]').filter(t => t.status === 'upcoming').length}</div>
          <div className="lbl">Upcoming Trips</div>
        </div>
        <div className="stat-card">
          <div className="num">{JSON.parse(localStorage.getItem('wl_trips') || '[]').filter(t => t.status === 'past').length}</div>
          <div className="lbl">Past Trips</div>
        </div>
      </div>
    </div>
  );
}
