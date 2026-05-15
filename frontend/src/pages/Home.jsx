import React, { useState, useEffect } from 'react';
import { MapPin, ArrowRight } from 'lucide-react';

const DESTINATIONS = [
  { id: 1, name: 'Santorini', country: 'Greece', image: 'https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?w=1600&auto=format', desc: 'Experience the magic of white-washed houses and blue domes.' },
  { id: 2, name: 'Kyoto', country: 'Japan', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1600&auto=format', desc: 'Wander through historic temples and serene bamboo groves.' },
  { id: 3, name: 'Amalfi Coast', country: 'Italy', image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=1600&auto=format', desc: 'Drive along dramatic coastlines with picturesque villages.' },
  { id: 4, name: 'Bali', country: 'Indonesia', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1600&auto=format', desc: 'Discover spiritual retreats and lush tropical landscapes.' },
];
const SLIDE_MS = 5000;

export default function HomePage({ onNavigate }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % DESTINATIONS.length), SLIDE_MS);
    return () => clearInterval(t);
  }, []);
  const cur = DESTINATIONS[idx];

  return (
    <div className="hero">
      <div className="hero-bg" style={{ backgroundImage: 'url(' + cur.image + ')' }} key={cur.id} />
      <div className="hero-overlay" />
      <div className="hero-content">
        <div className="hero-text">
          <div className="location-badge">
            <MapPin size={16} /> {cur.country}
          </div>
          <h1>{cur.name}</h1>
          <p>{cur.desc}</p>
          <button className="btn-accent" onClick={() => onNavigate('#/planner')}>
            Plan Trip with AI <ArrowRight size={18} />
          </button>
        </div>
        <div className="cards-row">
          {DESTINATIONS.map((d, i) => (
            <div
              key={d.id}
              className={'dest-card' + (i === idx ? ' active' : '')}
              onClick={() => setIdx(i)}
            >
              <img src={d.image} alt={d.name} />
              <div className="card-label">{d.name}</div>
              {i === idx && (
                <div className="prog-bar" style={{ animationDuration: SLIDE_MS + 'ms' }} />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
