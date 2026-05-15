import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';
import './HeroSlider.css';

const destinations = [
  {
    id: 1,
    name: 'Santorini',
    country: 'Greece',
    image: 'https://images.unsplash.com/photo-1613395877344-13d4a3215630?q=80&w=2000&auto=format&fit=crop',
    description: 'Experience the magic of white-washed houses and blue domes.',
  },
  {
    id: 2,
    name: 'Kyoto',
    country: 'Japan',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2000&auto=format&fit=crop',
    description: 'Wander through historic temples and serene bamboo groves.',
  },
  {
    id: 3,
    name: 'Amalfi Coast',
    country: 'Italy',
    image: 'https://images.unsplash.com/photo-1533669955142-6a73332af4db?q=80&w=2000&auto=format&fit=crop',
    description: 'Drive along dramatic coastlines with picturesque villages.',
  },
  {
    id: 4,
    name: 'Bali',
    country: 'Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2000&auto=format&fit=crop',
    description: 'Discover spiritual retreats and lush tropical landscapes.',
  }
];

const SLIDE_DURATION = 5000;

const HeroSlider = ({ onStartPlanning }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % destinations.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, []);

  const current = destinations[currentIndex];

  return (
    <div className="hero-slider">
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          className="hero-bg"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          style={{ backgroundImage: `url(${current.image})` }}
        />
      </AnimatePresence>
      
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <div className="hero-text animate-fade-in">
          <motion.div 
            key={`location-${current.id}`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="location-badge"
          >
            <MapPin size={18} /> {current.country}
          </motion.div>
          
          <motion.h1
            key={`title-${current.id}`}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {current.name}
          </motion.h1>
          
          <motion.p
            key={`desc-${current.id}`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {current.description}
          </motion.p>
          
          <motion.button 
            className="btn-primary glass-panel"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            onClick={onStartPlanning}
          >
            Plan Trip with AI <ArrowRight size={18} className="ml-2" />
          </motion.button>
        </div>

        <div className="cards-container">
          {destinations.map((dest, idx) => {
            const isActive = idx === currentIndex;
            return (
              <div 
                key={dest.id} 
                className={`timed-card ${isActive ? 'active' : ''}`}
                onClick={() => setCurrentIndex(idx)}
              >
                <img src={dest.image} alt={dest.name} />
                <div className="card-info">
                  <h4>{dest.name}</h4>
                </div>
                {isActive && (
                  <div className="progress-bar-container">
                    <div className="progress-bar" style={{ animationDuration: `${SLIDE_DURATION}ms` }}></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HeroSlider;
