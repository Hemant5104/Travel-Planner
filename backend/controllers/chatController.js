const SYSTEM_PROMPT = `You are an expert AI travel planner. When given a destination, dates, budget, and preferences, create a detailed, personalized day-by-day travel itinerary including accommodation suggestions, must-visit attractions, local food recommendations, transportation tips, and estimated costs. Format responses in clean markdown with clear sections.`;

export const chatWithAI = async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !messages.length) {
      return res.status(400).json({ error: 'Messages are required' });
    }

    // Accept either key for flexibility, but default to Gemini
    const apiKey = process.env.GEMINI_API_KEY || process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ reply: '⚠️ API Key is not configured. Please add GEMINI_API_KEY to your backend .env file.\n\nThen restart the backend server.' });
    }

    // Map messages to Gemini's format
    const geminiMessages = messages
      .filter(m => m.role === 'user' || m.role === 'assistant')
      .map(m => ({ 
        role: m.role === 'assistant' ? 'model' : 'user', 
        parts: [{ text: m.content }] 
      }));

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: SYSTEM_PROMPT }]
        },
        contents: geminiMessages,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error('Gemini API error:', err);
      return res.json({ reply: 'Sorry, there was an error communicating with the AI. Please try again.\n\nError: ' + response.status });
    }

    const data = await response.json();
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated.';

    res.json({ reply });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ reply: 'An error occurred. Please ensure your backend is properly configured.' });
  }
};
