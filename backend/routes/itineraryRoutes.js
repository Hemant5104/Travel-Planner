import express from 'express';
import { generateItinerary, getItineraries } from '../controllers/itineraryController.js';

const router = express.Router();

// Generate a new AI itinerary
router.post('/generate', generateItinerary);

// Get saved itineraries (mocked)
router.get('/', getItineraries);

export default router;
