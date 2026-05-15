import React, { useState } from 'react';
import { ArrowLeft, Mountain, Waves, Landmark, Camera, TreePine, Snowflake, Fish, Building2, Car, Sparkles, PartyPopper, Utensils } from 'lucide-react';

const ACTIVITIES = [
  { name: 'Adventure & Trekking', tagline: 'Push your limits', icon: 'Mountain', img: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&auto=format', dests: ['Nepal - Everest Base Camp', 'Peru - Inca Trail', 'New Zealand - Milford Track', 'Tanzania - Kilimanjaro'] },
  { name: 'Beach & Islands', tagline: 'Sun, sand, and serenity', icon: 'Waves', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format', dests: ['Maldives - Male Atoll', 'Thailand - Phi Phi', 'Greece - Santorini', 'Fiji - Mamanuca Islands'] },
  { name: 'Cultural Heritage', tagline: 'Walk through history', icon: 'Landmark', img: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&auto=format', dests: ['India - Rajasthan', 'Egypt - Luxor', 'Italy - Rome', 'Japan - Kyoto'] },
  { name: 'Wildlife Safari', tagline: 'Meet the wild', icon: 'TreePine', img: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&auto=format', dests: ['Kenya - Masai Mara', 'South Africa - Kruger', 'Tanzania - Serengeti', 'India - Ranthambore'] },
  { name: 'Culinary Tours', tagline: 'Taste the world', icon: 'Utensils', img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&auto=format', dests: ['Italy - Tuscany', 'Japan - Tokyo', 'Thailand - Bangkok', 'France - Lyon'] },
  { name: 'Skiing & Snow', tagline: 'Conquer the slopes', icon: 'Snowflake', img: 'https://images.unsplash.com/photo-1551524559-8af4e6624178?w=600&auto=format', dests: ['Switzerland - Zermatt', 'France - Chamonix', 'Japan - Niseko', 'Canada - Whistler'] },
  { name: 'Scuba Diving', tagline: 'Explore the deep', icon: 'Fish', img: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&auto=format', dests: ['Australia - Great Barrier Reef', 'Egypt - Red Sea', 'Maldives - Ari Atoll', 'Indonesia - Raja Ampat'] },
  { name: 'City Exploration', tagline: 'Urban adventures', icon: 'Building2', img: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=600&auto=format', dests: ['USA - New York', 'Japan - Tokyo', 'UK - London', 'France - Paris'] },
  { name: 'Road Trips', tagline: 'The open road awaits', icon: 'Car', img: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&auto=format', dests: ['USA - Route 66', 'Iceland - Ring Road', 'Australia - Great Ocean Road', 'Italy - Amalfi Drive'] },
  { name: 'Wellness & Spa', tagline: 'Relax and rejuvenate', icon: 'Sparkles', img: 'https://images.unsplash.com/photo-1540555700478-4be289fbec6f?w=600&auto=format', dests: ['Bali - Ubud', 'Thailand - Koh Samui', 'Iceland - Blue Lagoon', 'India - Kerala'] },
  { name: 'Festivals & Events', tagline: 'Celebrate globally', icon: 'PartyPopper', img: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&auto=format', dests: ['Brazil - Rio Carnival', 'Spain - La Tomatina', 'India - Holi', 'Germany - Oktoberfest'] },
  { name: 'Photography Tours', tagline: 'Capture the moment', icon: 'Camera', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&auto=format', dests: ['Iceland - Glaciers', 'Patagonia - Torres del Paine', 'Norway - Lofoten', 'Japan - Cherry Blossoms'] },
];

const ICONS = { Mountain, Waves, Landmark, Camera, TreePine, Snowflake, Fish, Building2, Car, Sparkles, PartyPopper, Utensils };

export default function ActivitiesPage() {
  const [selected, setSelected] = useState(null);

  if (selected) {
    const act = ACTIVITIES.find(a => a.name === selected);
    return (
      <div className="activity-detail">
        <div className="back-link" onClick={() => setSelected(null)}>
          <ArrowLeft size={18} /> Back to Activities
        </div>
        <h1>{act.name}</h1>
        <p className="desc">{act.tagline} — Explore top destinations for this activity around the world.</p>
        <div className="dest-grid">
          {act.dests.map(d => {
            const parts = d.split(' - ');
            return (
              <div className="dest-grid-card" key={d}>
                <img src={act.img} alt={d} />
                <div className="info">
                  <h4>{parts[1]}</h4>
                  <p>{parts[0]}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="activities-page">
      <h1>Activities</h1>
      <p className="subtitle">Choose your travel style and discover destinations that match</p>
      <div className="activities-grid">
        {ACTIVITIES.map(act => {
          const Icon = ICONS[act.icon] || Mountain;
          return (
            <div className="activity-card" key={act.name} onClick={() => setSelected(act.name)}>
              <img src={act.img} alt={act.name} loading="lazy" />
              <div className="activity-overlay">
                <h3>{act.name}</h3>
                <span className="tagline">{act.tagline}</span>
              </div>
              <div className="act-icon"><Icon size={20} /></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
