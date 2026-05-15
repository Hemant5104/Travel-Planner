import React, { useState } from 'react';
import { Search, ChevronDown, HelpCircle, CreditCard, Map, UserCircle } from 'lucide-react';

const FAQS = [
  { cat: 'Planning', q: 'How does the AI Travel Planner work?', a: 'Our AI analyzes millions of travel data points, reviews, and real-time information to create personalized day-by-day itineraries based on your destination, budget, dates, and interests.' },
  { cat: 'Planning', q: 'Can I customize the AI-generated itinerary?', a: 'Absolutely! After the AI generates your itinerary, you can ask follow-up questions to modify activities, adjust the budget, change hotels, or add/remove days.' },
  { cat: 'Planning', q: 'What information should I provide for the best results?', a: 'For optimal results, share your destination, travel dates, budget range, interests (adventure, culture, food, relaxation), group size, and any special requirements.' },
  { cat: 'Booking', q: 'Can I book hotels and flights through Wanderlust?', a: 'Currently, Wanderlust focuses on itinerary planning. We provide recommendations with links to trusted booking partners for hotels, flights, and activities.' },
  { cat: 'Booking', q: 'Are the price estimates accurate?', a: 'Price estimates are based on current averages and may vary. We recommend checking with booking partners for real-time pricing. Our estimates give you a reliable ballpark figure.' },
  { cat: 'Account', q: 'How do I save my travel plans?', a: 'Click the "Save to Trips" button after any AI response to save the itinerary to your Trips page. You can also access your chat history anytime from the AI Planner sidebar.' },
  { cat: 'Account', q: 'Is my personal data secure?', a: 'Yes, all data is stored locally on your device. We do not share your personal information or travel preferences with third parties.' },
  { cat: 'Planning', q: 'Can I plan trips for groups?', a: 'Yes! Just mention your group size and any special requirements (families with kids, elderly travelers, accessibility needs) and the AI will tailor recommendations accordingly.' },
];

export default function HelpPage() {
  const [cat, setCat] = useState('All');
  const [search, setSearch] = useState('');
  const [openIdx, setOpenIdx] = useState(null);

  const cats = ['All', 'Planning', 'Booking', 'Account'];
  const filtered = FAQS.filter(f => {
    if (cat !== 'All' && f.cat !== cat) return false;
    if (search && !f.q.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const catIcons = { Planning: Map, Booking: CreditCard, Account: UserCircle };

  return (
    <div className="help-page">
      <h1>How can we help?</h1>
      <p className="subtitle">Find answers to common questions about Wanderlust</p>
      <div className="help-search">
        <Search size={18} />
        <input placeholder="Search for answers..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div className="help-categories">
        {cats.map(c => (
          <button key={c} className={'help-cat-btn' + (cat === c ? ' active' : '')} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="faq-list">
        {filtered.map((f, i) => (
          <div key={i} className={'faq-item' + (openIdx === i ? ' open' : '')}>
            <div className="faq-question" onClick={() => setOpenIdx(openIdx === i ? null : i)}>
              {f.q}
              <ChevronDown size={18} />
            </div>
            {openIdx === i && <div className="faq-answer">{f.a}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
