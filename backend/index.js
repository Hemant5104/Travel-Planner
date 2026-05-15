import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import itineraryRoutes from './routes/itineraryRoutes.js';
import chatRoutes from './routes/chatRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/itinerary', itineraryRoutes);
app.use('/api/chat', chatRoutes);

app.get('/', (req, res) => {
  res.send('Wanderlust AI Travel Planner API is running');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
