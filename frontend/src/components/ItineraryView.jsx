import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, ArrowLeft, Calendar, Share2, Download } from 'lucide-react';
import './ItineraryView.css';

const ItineraryView = ({ itinerary, onBack }) => {
  if (!itinerary) return null;

  return (
    <motion.div 
      className="itinerary-view"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
    >
      <div 
        className="itinerary-header"
        style={{ backgroundImage: `url(${itinerary.coverImage})` }}
      >
        <div className="header-overlay"></div>
        <button className="back-btn glass-panel" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <div className="header-actions">
          <button className="icon-btn"><Share2 size={20} /></button>
          <button className="icon-btn"><Download size={20} /></button>
        </div>
        
        <div className="header-content">
          <div className="badges">
            <span className="badge"><Calendar size={14} /> {itinerary.days} Days</span>
            {itinerary.interests && <span className="badge"><MapPin size={14} /> {itinerary.interests}</span>}
          </div>
          <h1>Your Trip to {itinerary.destination}</h1>
          <p>Curated specifically for you by Wanderlust AI</p>
        </div>
      </div>

      <div className="itinerary-body">
        <div className="timeline">
          {itinerary.schedule.map((day, idx) => (
            <motion.div 
              key={idx} 
              className="timeline-item"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + idx * 0.1 }}
            >
              <div className="timeline-marker">
                <div className="marker-dot"></div>
                {idx !== itinerary.schedule.length - 1 && <div className="marker-line"></div>}
              </div>
              <div className="timeline-content glass-panel">
                <h3>{day.title}</h3>
                <div className="activities">
                  {day.activities.map((activity, aIdx) => (
                    <div key={aIdx} className="activity">
                      <div className="time">
                        <Clock size={14} /> {activity.time}
                      </div>
                      <p>{activity.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ItineraryView;
