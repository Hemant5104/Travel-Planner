// In a real application, you would integrate the Google Gemini API or OpenAI API here.
// Example: import { GoogleGenerativeAI } from "@google/generative-ai";

let mockDatabase = [];

export const generateItinerary = async (req, res) => {
  try {
    const { destination, days, interests } = req.body;

    if (!destination || !days) {
      return res.status(400).json({ error: 'Destination and days are required' });
    }

    // --- AI INTEGRATION POINT ---
    // Here is where you would call the AI service.
    // Example with Gemini:
    // const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    // const model = genAI.getGenerativeModel({ model: "gemini-pro"});
    // const prompt = `Create a ${days}-day travel itinerary for ${destination} focusing on ${interests}.`;
    // const result = await model.generateContent(prompt);
    // const aiResponse = result.response.text();

    // Simulating AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 2500));

    // Mock AI Response structured as JSON
    const newItinerary = {
      id: Date.now().toString(),
      destination,
      days,
      interests,
      coverImage: `https://source.unsplash.com/1600x900/?${encodeURIComponent(destination)}`,
      schedule: Array.from({ length: days }).map((_, index) => ({
        day: index + 1,
        title: `Day ${index + 1} in ${destination}`,
        activities: [
          { time: '09:00 AM', description: 'Morning exploration and local breakfast' },
          { time: '01:00 PM', description: `Visit iconic landmarks related to ${interests || 'local culture'}` },
          { time: '07:00 PM', description: 'Dinner at a highly-rated local restaurant' },
        ],
      })),
      createdAt: new Date().toISOString(),
    };

    mockDatabase.push(newItinerary);

    res.status(201).json({
      success: true,
      message: 'Itinerary generated successfully via AI',
      data: newItinerary,
    });
  } catch (error) {
    console.error('Error generating itinerary:', error);
    res.status(500).json({ error: 'Failed to generate itinerary' });
  }
};

export const getItineraries = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: mockDatabase,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch itineraries' });
  }
};
