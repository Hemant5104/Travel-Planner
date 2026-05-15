import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Plus, Copy, Bookmark, MessageSquare } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export default function AiPlanner() {
  const [sessions, setSessions] = useState(() => {
    try { return JSON.parse(localStorage.getItem('wl_chats')) || []; } catch { return []; }
  });
  const [activeId, setActiveId] = useState(null);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const msgEnd = useRef(null);

  // Get destination from URL param if coming from Discover
  useEffect(() => {
    const hash = window.location.hash;
    if (hash.includes('dest=')) {
      const dest = decodeURIComponent(hash.split('dest=')[1]);
      if (dest && !activeId) {
        setInput('Plan a 5-day trip to ' + dest);
      }
    }
  }, []);

  const active = sessions.find(s => s.id === activeId);
  const msgs = active ? active.messages : [];

  const save = (updated) => {
    setSessions(updated);
    localStorage.setItem('wl_chats', JSON.stringify(updated));
  };

  const newChat = () => {
    const s = { id: Date.now().toString(), title: 'New Plan', messages: [
      { role: 'ai', text: "Hi! I'm your AI Travel Planner. Tell me your dream destination, budget, travel dates, and preferences — I'll build your perfect itinerary." }
    ]};
    const updated = [s, ...sessions];
    save(updated);
    setActiveId(s.id);
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    let sid = activeId;
    let updated = [...sessions];

    if (!sid) {
      const s = { id: Date.now().toString(), title: input.slice(0, 30), messages: [
        { role: 'ai', text: "Hi! I'm your AI Travel Planner. Tell me your dream destination, budget, travel dates, and preferences — I'll build your perfect itinerary." }
      ]};
      updated = [s, ...updated];
      sid = s.id;
      setActiveId(sid);
    }

    const idx = updated.findIndex(s => s.id === sid);
    updated[idx].messages.push({ role: 'user', text: input });
    updated[idx].title = updated[idx].messages.find(m => m.role === 'user')?.text.slice(0, 30) || 'Plan';
    save(updated);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updated[idx].messages.map(m => ({ role: m.role === 'ai' ? 'assistant' : 'user', content: m.text })) })
      });
      const data = await res.json();
      const aiText = data.reply || 'Sorry, I could not generate a response. Please try again.';
      updated = [...sessions];
      const i2 = updated.findIndex(s => s.id === sid);
      if (i2 === -1) { updated = [...updated]; }
      const fresh = [...updated];
      const fi = fresh.findIndex(s => s.id === sid);
      fresh[fi].messages.push({ role: 'ai', text: aiText });
      save(fresh);
    } catch {
      const fresh = [...sessions];
      const fi = fresh.findIndex(s => s.id === sid);
      if (fi >= 0) {
        fresh[fi].messages.push({ role: 'ai', text: "I'm having trouble connecting right now. Please make sure the backend server is running and your API key is configured." });
        save(fresh);
      }
    }
    setLoading(false);
  };

  useEffect(() => { msgEnd.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, loading]);

  const copyText = (text) => { navigator.clipboard.writeText(text); };

  const saveTrip = (text) => {
    const trips = JSON.parse(localStorage.getItem('wl_trips') || '[]');
    trips.push({ id: Date.now(), name: 'AI Generated Trip', dest: 'Custom', dates: new Date().toLocaleDateString(), duration: '—', status: 'upcoming', itinerary: text, img: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&auto=format' });
    localStorage.setItem('wl_trips', JSON.stringify(trips));
    alert('Trip saved! Check your Trips page.');
  };



  return (
    <div className="planner-page">
      <div className="chat-sidebar">
        <button className="new-chat-btn" onClick={newChat}><Plus size={18} /> New Plan</button>
        <h3>History</h3>
        <div className="chat-history">
          {sessions.map(s => (
            <div key={s.id} className={'chat-history-item' + (s.id === activeId ? ' active' : '')} onClick={() => setActiveId(s.id)}>
              <MessageSquare size={14} style={{ marginRight: 6, flexShrink: 0 }} /> {s.title}
            </div>
          ))}
          {sessions.length === 0 && <div style={{ color: 'var(--text-muted)', fontSize: '.85rem', padding: '.5rem' }}>No chats yet. Start a new plan!</div>}
        </div>
      </div>

      <div className="chat-main">
        <div className="chat-messages">
          {!activeId && msgs.length === 0 && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '1rem' }}>
              <MessageSquare size={48} style={{ color: 'var(--text-muted)', opacity: .3 }} />
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem' }}>AI Travel Planner</h2>
              <p style={{ color: 'var(--text-muted)', maxWidth: 400 }}>Start a new conversation or select a previous plan from the sidebar.</p>
              <button className="btn-accent" onClick={newChat}>Start Planning</button>
            </div>
          )}
          {msgs.map((m, i) => (
            <div key={i} className={'msg ' + (m.role === 'user' ? 'user' : 'ai')}>
              <div className="msg-bubble">{m.role === 'ai' ? <ReactMarkdown>{m.text}</ReactMarkdown> : m.text}</div>
              {m.role === 'ai' && i > 0 && (
                <div className="msg-actions">
                  <button onClick={() => copyText(m.text)}><Copy size={12} /> Copy</button>
                  <button onClick={() => saveTrip(m.text)}><Bookmark size={12} /> Save to Trips</button>
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="typing-indicator">
              <span /><span /><span />
            </div>
          )}
          <div ref={msgEnd} />
        </div>

        <div className="chat-input-bar">
          <input
            placeholder="Tell me about your dream trip..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') sendMessage(); }}
          />
          <button className="icon-btn"><Mic size={18} /></button>
          <button className="send-btn" onClick={sendMessage} disabled={loading || !input.trim()}>
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
