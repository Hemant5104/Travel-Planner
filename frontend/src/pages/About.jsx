import React from 'react';
import { Globe, Users, Map, Plane } from 'lucide-react';

const STATS = [
  { icon: Globe, val: '195+', lbl: 'Countries Covered' },
  { icon: Users, val: '50K+', lbl: 'Happy Travelers' },
  { icon: Map, val: '120K+', lbl: 'Trips Planned' },
  { icon: Plane, val: '99%', lbl: 'Satisfaction Rate' },
];

const TEAM = [
  { name: 'Sarah Chen', role: 'CEO & Founder', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format' },
  { name: 'Marcus Johnson', role: 'Head of AI', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format' },
  { name: 'Priya Sharma', role: 'Lead Designer', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&auto=format' },
  { name: 'David Kim', role: 'CTO', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&auto=format' },
];

export default function AboutPage() {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>About Wanderlust</h1>
        <p>We believe every journey should be extraordinary. Founded in 2024, Wanderlust combines cutting-edge AI technology with deep travel expertise to help you plan the perfect trip — effortlessly.</p>
      </div>

      <div className="about-stats">
        {STATS.map(s => (
          <div className="about-stat" key={s.lbl}>
            <div className="val">{s.val}</div>
            <div className="lbl">{s.lbl}</div>
          </div>
        ))}
      </div>

      <div className="about-section">
        <h2>Our Mission</h2>
        <p className="mission">"To democratize travel planning by making world-class, personalized itineraries accessible to everyone — powered by AI, crafted with passion."</p>
      </div>

      <div className="about-section">
        <h2>Meet the Team</h2>
        <div className="team-grid">
          {TEAM.map(t => (
            <div className="team-card" key={t.name}>
              <div className="team-avatar"><img src={t.img} alt={t.name} /></div>
              <h4>{t.name}</h4>
              <p>{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
