import React, { useState } from 'react';
import { Calendar, Clock, Star, MapPin, ArrowRight, Luggage, X } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export default function TripsPage({ onNavigate }) {
  const [tab, setTab] = useState('upcoming');
  const [activeTrip, setActiveTrip] = useState(null);
  const [trips] = useState(() => {
    try { return JSON.parse(localStorage.getItem('wl_trips')) || []; } catch { return []; }
  });

  const upcoming = trips.filter(t => t.status === 'upcoming');
  const past = trips.filter(t => t.status === 'past');
  const list = tab === 'upcoming' ? upcoming : past;

  const daysUntil = () => Math.floor(Math.random() * 30) + 3;

  return (
    <div className="trips-page">
      <h1>Your Trips</h1>
      <div className="trip-tabs">
        <button className={tab === 'upcoming' ? 'active' : ''} onClick={() => setTab('upcoming')}>Upcoming Trips</button>
        <button className={tab === 'past' ? 'active' : ''} onClick={() => setTab('past')}>Past Trips</button>
      </div>

      {list.length === 0 ? (
        <div className="empty-state">
          <Luggage size={64} />
          <h3>{tab === 'upcoming' ? 'No upcoming trips yet' : 'No past trips yet'}</h3>
          <p>{tab === 'upcoming' ? 'Start planning your next adventure with our AI Planner' : 'Your completed trips will appear here'}</p>
          {tab === 'upcoming' && (
            <button className="btn-accent" onClick={() => onNavigate('#/planner')}>
              Plan your first trip <ArrowRight size={16} />
            </button>
          )}
        </div>
      ) : (
        <div className="trips-grid">
          {list.map(trip => (
            <div className="trip-card" key={trip.id}>
              <div className="trip-img">
                <img src={trip.img || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&auto=format'} alt={trip.name} />
                <span className={'status-badge ' + trip.status}>{trip.status === 'upcoming' ? 'Confirmed' : trip.status === 'past' ? 'Completed' : 'Planning'}</span>
              </div>
              <div className="trip-body">
                <h3>{trip.name || trip.dest}</h3>
                <div className="trip-meta">
                  <span><Calendar size={14} /> {trip.dates || 'TBD'}</span>
                  <span><Clock size={14} /> {trip.duration || '—'}</span>
                </div>
                {tab === 'upcoming' && <div className="countdown"><MapPin size={14} /> In {daysUntil()} days</div>}
                {tab === 'past' && (
                  <div className="stars">
                    {[1,2,3,4,5].map(s => <Star key={s} size={16} fill={s <= 4 ? '#ffa502' : 'none'} />)}
                  </div>
                )}
                <div className="trip-actions">
                  <button className="btn-view" onClick={() => setActiveTrip(trip)}>View Itinerary</button>
                  <button className="btn-edit">{tab === 'past' ? 'Write Review' : 'Edit'}</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTrip && (
        <div className="country-modal-backdrop" onClick={() => setActiveTrip(null)}>
          <div className="country-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: '800px', width: '90%', maxHeight: '90vh', overflowY: 'auto', background: 'var(--bg-card)', padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '1rem' }}>
              <h2 style={{ fontSize: '1.5rem', margin: 0 }}>{activeTrip.name}</h2>
              <button className="icon-btn" onClick={() => setActiveTrip(null)}><X size={24} /></button>
            </div>
            <div className="msg-bubble" style={{ background: 'transparent', border: 'none', padding: 0 }}>
              <ReactMarkdown>{activeTrip.itinerary}</ReactMarkdown>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
