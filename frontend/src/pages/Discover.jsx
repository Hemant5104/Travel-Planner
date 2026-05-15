import React, { useState } from 'react';
import { MapPin, X, Star, ArrowRight } from 'lucide-react';

const CONTINENTS = [
  { name: 'Europe', emoji: '🏰', hero: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1600&auto=format',
    countries: [
      { name: 'France', flag: '🇫🇷', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&auto=format', desc: 'Romance, art, and culinary excellence in the heart of Western Europe.', attractions: ['Eiffel Tower', 'Louvre Museum', 'Mont Saint-Michel'] },
      { name: 'Italy', flag: '🇮🇹', img: 'https://images.unsplash.com/photo-1515859005217-8a1f08870f59?w=400&auto=format', desc: 'Ancient ruins, Renaissance art, and world-class cuisine.', attractions: ['Colosseum', 'Venice Canals', 'Amalfi Coast'] },
      { name: 'Spain', flag: '🇪🇸', img: 'https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=400&auto=format', desc: 'Vibrant culture, stunning beaches, and passionate flamenco.', attractions: ['Sagrada Familia', 'Alhambra', 'Park Guell'] },
      { name: 'Greece', flag: '🇬🇷', img: 'https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?w=400&auto=format', desc: 'Birthplace of democracy with stunning islands and ruins.', attractions: ['Santorini', 'Acropolis', 'Mykonos'] },
      { name: 'Switzerland', flag: '🇨🇭', img: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=400&auto=format', desc: 'Alpine beauty, precision, and chocolate paradise.', attractions: ['Matterhorn', 'Lake Geneva', 'Jungfrau'] },
      { name: 'Iceland', flag: '🇮🇸', img: 'https://images.unsplash.com/photo-1504829857797-ddff29c27927?w=400&auto=format', desc: 'Land of fire and ice with geysers and northern lights.', attractions: ['Blue Lagoon', 'Northern Lights', 'Golden Circle'] },
    ]},
  { name: 'Asia', emoji: '⛩️', hero: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1600&auto=format',
    countries: [
      { name: 'Japan', flag: '🇯🇵', img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&auto=format', desc: 'Ancient traditions meet futuristic technology.', attractions: ['Mount Fuji', 'Kyoto Temples', 'Tokyo Tower'] },
      { name: 'Thailand', flag: '🇹🇭', img: 'https://images.unsplash.com/photo-1528181304800-259b08848526?w=400&auto=format', desc: 'Tropical beaches, ornate temples, and incredible street food.', attractions: ['Grand Palace', 'Phi Phi Islands', 'Chiang Mai'] },
      { name: 'India', flag: '🇮🇳', img: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400&auto=format', desc: 'A tapestry of colors, spirituality, and ancient history.', attractions: ['Taj Mahal', 'Jaipur', 'Kerala Backwaters'] },
      { name: 'Vietnam', flag: '🇻🇳', img: 'https://images.unsplash.com/photo-1528127269322-539801943592?w=400&auto=format', desc: 'Stunning landscapes, rich history, and vibrant street life.', attractions: ['Ha Long Bay', 'Hoi An', 'Ho Chi Minh City'] },
      { name: 'Maldives', flag: '🇲🇻', img: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400&auto=format', desc: 'Crystal-clear waters and luxury overwater bungalows.', attractions: ['Male Atoll', 'Underwater Restaurant', 'Bioluminescent Beach'] },
    ]},
  { name: 'Africa', emoji: '🦁', hero: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1600&auto=format',
    countries: [
      { name: 'Morocco', flag: '🇲🇦', img: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=400&auto=format', desc: 'Exotic markets, desert dunes, and colorful medinas.', attractions: ['Marrakech Souks', 'Sahara Desert', 'Chefchaouen'] },
      { name: 'Kenya', flag: '🇰🇪', img: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=400&auto=format', desc: 'World-renowned wildlife safaris and stunning landscapes.', attractions: ['Masai Mara', 'Mount Kenya', 'Diani Beach'] },
      { name: 'South Africa', flag: '🇿🇦', img: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=400&auto=format', desc: 'Diverse wildlife, vineyards, and vibrant cities.', attractions: ['Table Mountain', 'Kruger Park', 'Cape of Good Hope'] },
      { name: 'Egypt', flag: '🇪🇬', img: 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?w=400&auto=format', desc: 'Ancient pyramids and the timeless Nile River.', attractions: ['Pyramids of Giza', 'Luxor Temple', 'Valley of Kings'] },
      { name: 'Tanzania', flag: '🇹🇿', img: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400&auto=format', desc: 'Home to Kilimanjaro and the Serengeti migration.', attractions: ['Mount Kilimanjaro', 'Serengeti', 'Zanzibar'] },
    ]},
  { name: 'South America', emoji: '🌎', hero: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=1600&auto=format',
    countries: [
      { name: 'Brazil', flag: '🇧🇷', img: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=400&auto=format', desc: 'Samba rhythms, Amazon rainforest, and iconic beaches.', attractions: ['Christ the Redeemer', 'Amazon Rainforest', 'Iguazu Falls'] },
      { name: 'Peru', flag: '🇵🇪', img: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=400&auto=format', desc: 'Lost Incan cities and breathtaking Andean landscapes.', attractions: ['Machu Picchu', 'Sacred Valley', 'Lake Titicaca'] },
      { name: 'Argentina', flag: '🇦🇷', img: 'https://images.unsplash.com/photo-1589909202802-8f4aadce1849?w=400&auto=format', desc: 'Tango, Patagonia glaciers, and world-class wine.', attractions: ['Buenos Aires', 'Perito Moreno Glacier', 'Mendoza Vineyards'] },
      { name: 'Colombia', flag: '🇨🇴', img: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?w=400&auto=format', desc: 'Colorful colonial towns and Caribbean coastline.', attractions: ['Cartagena', 'Cocora Valley', 'Medellin'] },
    ]},
  { name: 'North America', emoji: '🗽', hero: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=1600&auto=format',
    countries: [
      { name: 'USA', flag: '🇺🇸', img: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=400&auto=format', desc: 'Vast landscapes from Grand Canyon to NYC skylines.', attractions: ['Grand Canyon', 'New York City', 'Yellowstone'] },
      { name: 'Canada', flag: '🇨🇦', img: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?w=400&auto=format', desc: 'Majestic mountains, lakes, and northern wilderness.', attractions: ['Banff', 'Niagara Falls', 'Vancouver'] },
      { name: 'Mexico', flag: '🇲🇽', img: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?w=400&auto=format', desc: 'Ancient Mayan ruins, beaches, and vibrant cuisine.', attractions: ['Chichen Itza', 'Cancun', 'Mexico City'] },
      { name: 'Costa Rica', flag: '🇨🇷', img: 'https://images.unsplash.com/photo-1519999482648-25049ddd37b1?w=400&auto=format', desc: 'Rainforests, volcanoes, and pure biodiversity.', attractions: ['Arenal Volcano', 'Manuel Antonio', 'Monteverde'] },
    ]},
  { name: 'Oceania', emoji: '🏝️', hero: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=1600&auto=format',
    countries: [
      { name: 'Australia', flag: '🇦🇺', img: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=400&auto=format', desc: 'Outback adventures, coral reefs, and iconic landmarks.', attractions: ['Great Barrier Reef', 'Sydney Opera House', 'Uluru'] },
      { name: 'New Zealand', flag: '🇳🇿', img: 'https://images.unsplash.com/photo-1469521669194-babb45599def?w=400&auto=format', desc: 'Breathtaking fjords, mountains, and Maori culture.', attractions: ['Milford Sound', 'Hobbiton', 'Queenstown'] },
      { name: 'Fiji', flag: '🇫🇯', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&auto=format', desc: 'Tropical paradise with crystal-clear lagoons.', attractions: ['Mamanuca Islands', 'Coral Coast', 'Nadi'] },
    ]},
];

export default function DiscoverPage({ onNavigate }) {
  const [modal, setModal] = useState(null);
  const [heroIdx, setHeroIdx] = useState(0);

  React.useEffect(() => {
    const t = setInterval(() => setHeroIdx(i => (i + 1) % CONTINENTS.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="discover-page">
      <div className="discover-hero">
        <div className="discover-hero-bg" style={{ backgroundImage: 'url(' + CONTINENTS[heroIdx].hero + ')' }} />
        <div className="discover-hero-overlay" />
        <div className="discover-hero-text">
          <h1>{CONTINENTS[heroIdx].emoji} Discover {CONTINENTS[heroIdx].name}</h1>
          <p>Explore countries, cultures, and hidden gems across every continent</p>
        </div>
      </div>

      {CONTINENTS.map(continent => (
        <div className="continent-section" key={continent.name}>
          <h2><span>{continent.emoji}</span> {continent.name}</h2>
          <div className="country-row">
            {continent.countries.map(c => (
              <div className="country-card" key={c.name} onClick={() => setModal(c)}>
                <img src={c.img} alt={c.name} loading="lazy" />
                <div className="country-info">
                  <span className="flag">{c.flag}</span>
                  <span className="name">{c.name}</span>
                </div>
                <div className="explore-badge">Explore</div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {modal && (
        <div className="country-modal-backdrop" onClick={() => setModal(null)}>
          <div className="country-modal" onClick={e => e.stopPropagation()}>
            <div className="country-modal-header">
              <img src={modal.img} alt={modal.name} />
              <button className="icon-btn modal-close" onClick={() => setModal(null)}><X size={20} /></button>
            </div>
            <div className="country-modal-body">
              <h2>{modal.flag} {modal.name}</h2>
              <p className="modal-desc">{modal.desc}</p>
              <h3>Top Attractions</h3>
              <ul className="attraction-list">
                {modal.attractions.map(a => (
                  <li key={a}><Star size={14} /> {a}</li>
                ))}
              </ul>
              <button className="btn-accent" onClick={() => { setModal(null); onNavigate('#/planner?dest=' + encodeURIComponent(modal.name)); }}>
                Plan a Trip <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
