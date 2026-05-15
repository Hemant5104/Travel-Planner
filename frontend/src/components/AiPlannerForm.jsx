import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plane, Calendar, Heart, X, Sparkles } from 'lucide-react';
import './AiPlannerForm.css';

const AiPlannerForm = ({ onClose, onGenerate }) => {
  const [destination, setDestination] = useState('');
  const [days, setDays] = useState(3);
  const [interests, setInterests] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsGenerating(true);
    
    // Simulate API Call to backend
    try {
      const response = await fetch('http://localhost:5000/api/itinerary/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ destination, days: parseInt(days), interests })
      });
      const data = await response.json();
      
      setIsGenerating(false);
      onGenerate(data.data); // pass generated itinerary up
    } catch (error) {
      console.error("Error generating itinerary:", error);
      setIsGenerating(false);
    }
  };

  return (
    <motion.div 
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div 
        className="planner-form glass-panel"
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 20, opacity: 0 }}
      >
        <button className="close-btn" onClick={onClose}><X size={24} /></button>
        
        <div className="form-header">
          <div className="sparkle-icon"><Sparkles size={28} /></div>
          <h2>AI Travel Architect</h2>
          <p>Tell us your dream destination, and our AI will craft the perfect itinerary.</p>
        </div>

        {isGenerating ? (
          <div className="generating-state">
            <div className="loader"></div>
            <h3>Designing your perfect trip...</h3>
            <p>Analyzing millions of travel data points</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label><Plane size={18} /> Destination</label>
              <input 
                type="text" 
                placeholder="e.g. Paris, France" 
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                required
              />
            </div>
            
            <div className="input-group">
              <label><Calendar size={18} /> Duration (Days)</label>
              <input 
                type="number" 
                min="1" 
                max="30" 
                value={days}
                onChange={(e) => setDays(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label><Heart size={18} /> Interests</label>
              <input 
                type="text" 
                placeholder="e.g. Art, Food, History" 
                value={interests}
                onChange={(e) => setInterests(e.target.value)}
              />
            </div>

            <button type="submit" className="btn-submit">
              Generate Itinerary <Sparkles size={18} className="ml-2" />
            </button>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
};

export default AiPlannerForm;
