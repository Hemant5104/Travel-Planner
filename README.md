# Wanderlust - AI Travel Planner

Wanderlust is a full-stack web application designed to help users plan their travels effortlessly using Artificial Intelligence. With its sleek and modern interface, users can discover new destinations, find exciting activities, and generate personalized itineraries with the built-in AI Planner.

## Features

- **AI-Powered Itinerary Generation:** Get personalized day-by-day travel plans using advanced AI.
- **Discover Destinations:** Browse through curated lists of top travel locations.
- **Activity Recommendations:** Find things to do tailored to your interests.
- **Trip Management:** Save your favorite itineraries and view them later in your dashboard.
- **User Authentication:** Secure sign-up and login functionality.
- **User Profile:** Manage your account details and view your travel history.
- **Responsive Design:** A beautiful, responsive interface optimized for both desktop and mobile devices.

## Tech Stack

### Frontend
- **React.js (v19)**
- **Vite**
- **Framer Motion** (for animations)
- **Lucide React** (for icons)
- **React Markdown**

### Backend
- **Node.js**
- **Express.js**
- **MongoDB & Mongoose** (Database)

## Project Structure

```
travel_planner/
├── backend/       # Node.js + Express server
│   ├── controllers/
│   ├── routes/
│   ├── index.js
│   └── package.json
└── frontend/      # React + Vite client
    ├── public/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── styles/
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

## Getting Started

### Prerequisites
- Node.js installed on your machine
- MongoDB instance running locally or a MongoDB URI

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` directory and add the necessary environment variables (e.g., `PORT`, `MONGO_URI`, and any AI API keys).
4. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

## License

This project is open-source and available under the MIT License.
