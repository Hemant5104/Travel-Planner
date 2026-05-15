import React from 'react';
import { Star } from 'lucide-react';

const REVIEWS = [
  { name: 'Emily Watson', dest: 'Santorini, Greece', stars: 5, text: 'The AI planner created a flawless 7-day itinerary. Every restaurant suggestion was incredible, and the timing between activities was perfect.', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format' },
  { name: 'James Lee', dest: 'Tokyo, Japan', stars: 5, text: 'I was blown away by how detailed the plan was — it even included which JR lines to take between neighborhoods. Saved me hours of research!', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format' },
  { name: 'Ananya Patel', dest: 'Bali, Indonesia', stars: 4, text: 'Loved the mix of cultural experiences and relaxation. The budget breakdown was super helpful for planning.', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format' },
  { name: 'Carlos Rivera', dest: 'Machu Picchu, Peru', stars: 5, text: 'The AI knew about altitude acclimatization tips and suggested the perfect order to visit Cusco before the trek. Incredibly thoughtful planning.', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format' },
  { name: 'Sophie Müller', dest: 'Iceland Ring Road', stars: 5, text: 'Our 10-day road trip was magical. The AI even factored in sunset times for the best photo spots at each location!', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format' },
  { name: 'Raj Krishnan', dest: 'Swiss Alps', stars: 4, text: 'Great activity recommendations for our family trip. The kids loved every adventure the AI suggested. Would definitely use again.', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format' },
  { name: 'Lisa Thompson', dest: 'Amalfi Coast, Italy', stars: 5, text: 'From hidden beach coves to the best limoncello spots — this AI knows Italy better than most travel agents I have used.', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format' },
  { name: 'Yuki Tanaka', dest: 'New Zealand', stars: 5, text: 'The adventure itinerary was perfectly balanced between thrilling activities and rest days. Bungee jumping in Queenstown was the highlight!', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format' },
  { name: 'Maria Gonzalez', dest: 'Morocco', stars: 4, text: 'Navigating the medinas was so much easier with the AI step-by-step directions. The riad recommendations were spot on.', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format' },
];

export default function TestimonialsPage() {
  return (
    <div className="testimonials-page">
      <h1>What Travelers Say</h1>
      <p className="subtitle">Real experiences from real adventurers who planned with Wanderlust AI</p>
      <div className="testimonial-masonry">
        {REVIEWS.map((r, i) => (
          <div className="testimonial-card" key={i}>
            <div className="tc-header">
              <div className="tc-avatar"><img src={r.img} alt={r.name} /></div>
              <div>
                <div className="tc-name">{r.name}</div>
                <div className="tc-dest">{r.dest}</div>
              </div>
            </div>
            <div className="tc-stars">
              {[1,2,3,4,5].map(s => <Star key={s} size={14} fill={s <= r.stars ? '#ffa502' : 'none'} stroke={s <= r.stars ? '#ffa502' : 'var(--text-muted)'} />)}
            </div>
            <div className="tc-text">{r.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
