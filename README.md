# AI Roleplay Assessment Tool

A voice-based AI roleplay assessment tool for evaluating telecom store executive skills.

## Features

- **Home Screen**: Scenario briefing with start button
- **Roleplay Screen**: Live voice conversation with AI customer, real-time transcript, timer
- **Score Screen**: Visual display of performance scores with criteria breakdown

## Tech Stack

- **Frontend**: React with Vite
- **Backend**: Node.js with Express
- **AI**: Anthropic Claude API
- **Speech**: Web Speech API (STT and TTS)

## Setup

### Prerequisites

- Node.js (v16+)
- npm or yarn
- Anthropic Claude API key

### Installation

1. Clone the repository
2. Install server dependencies:
   ```bash
   cd server
   npm install
   ```
3. Install client dependencies:
   ```bash
   cd client
   npm install
   ```

### Configuration

1. Create a `.env` file in the `server` directory from `server/.env.example`:
   ```bash
   cd server
   cp .env.example .env
   ```
2. Set your Claude API key in `server/.env`:
   ```env
   CLAUDE_API_KEY=your_claude_api_key_here
   ```
3. Create a `.env` file in the `client` directory from `client/.env.example`:
   ```bash
   cd ../client
   cp .env.example .env
   ```
4. Set the frontend API URL in `client/.env`:
   ```env
   VITE_API_URL=http://localhost:5000
   ```

### Running the Application

1. Start the server:
   ```bash
   cd server
   npm run dev
   ```
2. Start the client:
   ```bash
   cd client
   npm run dev
   ```
3. Open http://localhost:5173 in your browser

### Deployment

- Deploy the frontend to Vercel, Netlify, or similar
- Deploy the backend to Render, Railway, or another Node host
- Update `VITE_API_URL` to the deployed backend URL in `client/.env`

## Deployment

- **Frontend**: Deploy to Vercel, Netlify, or similar
- **Backend**: Deploy to Render, Railway, or similar
- Ensure CORS is configured for your deployed backend URL

## Usage

1. Visit the home page to read the scenario
2. Click "Start Roleplay"
3. Hold the mic button to speak, release to send
4. AI responds with voice
5. End the roleplay to see scores

## Mobile Compatibility

- Works on Chrome desktop and mobile
- Requires microphone and speaker permissions
- Push-to-talk interface optimized for mobile

## Scoring Criteria

- Empathy
- Communication
- Problem Solving
- Customer Service
- Technical Knowledge
- Overall (average of above)