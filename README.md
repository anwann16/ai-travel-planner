# TravelMind - AI-Powered Travel Planning Platform

> Intelligent trip planning powered by Xiaomi MiMo API

**Live Demo:** https://mimo-travel-planner.vercel.app

---

## Overview

TravelMind is a production-grade AI travel planning platform that demonstrates **heavy, sustained MiMo API consumption across ALL available modalities** — reasoning, multimodal vision, web search, text-to-speech, and 1M context window.

Unlike simple chatbot wrappers, TravelMind orchestrates multiple MiMo models simultaneously in a single user session, consuming 200K-500K tokens per trip planning interaction.

---

## Features

### 1. Smart Itinerary Generator
**Model:** `mimo-v2.5-pro` (thinking mode enabled)
**Tokens:** ~40K per request

Generates complete day-by-day itineraries with:
- Activity scheduling with time optimization
- Route planning between locations
- Budget allocation and cost estimates
- Weather-aware recommendations
- Logistics reasoning (opening hours, travel time, crowd levels)

### 2. Destination Photo Analyzer
**Model:** `mimo-v2.5` (multimodal)
**Tokens:** ~10K per request

Analyzes uploaded travel photos to:
- Identify location/attraction
- Extract practical info (hours, prices from signs)
- Estimate visit duration and best times
- Provide photography tips

### 3. Real-Time Price Finder
**Model:** `mimo-v2.5` + `web_search` plugin
**Tokens:** ~8K per request

Live price comparison across platforms:
- Flights (origin → destination, dates, passengers)
- Hotels (location, check-in/out, rooms)
- Attractions and activities

### 4. Local Food & Culture Guide
**Model:** `mimo-v2.5-pro` + `web_search`
**Tokens:** ~15K per request

Personalized recommendations including:
- Must-try local dishes with dietary filtering
- Restaurant suggestions with ratings
- Cultural etiquette tips
- Useful phrases in local language

### 5. Audio City Guide
**Model:** `mimo-v2.5-tts`
**Tokens:** ~3K per request

Generated audio narrations for:
- Walking tour guides
- Attraction descriptions
- Turn-by-turn directions

### 6. Trip Context Memory
**Model:** `mimo-v2.5-pro` (1M context window)
**Tokens:** ~100K per analysis

Long-term memory features:
- Full conversation history per trip
- Preference pattern detection
- Cross-session personalization

---

## Token Consumption

| Feature | Tokens/Request | Daily Est. | Daily Tokens |
|---------|---------------|------------|--------------|
| Itinerary Generator | 40,000 | 50 req | 2,000,000 |
| Photo Analyzer | 10,000 | 100 req | 1,000,000 |
| Price Finder | 8,000 | 150 req | 1,200,000 |
| Food Guide | 15,000 | 50 req | 750,000 |
| Audio Guide | 3,000 | 80 req | 240,000 |
| Trip Memory | 100,000 | 15 req | 1,500,000 |

**Total: ~6.7M tokens/day, ~200M tokens/month**

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** Lucide React, Framer Motion
- **AI API:** Xiaomi MiMo API (OpenAI-compatible)
- **Deployment:** Vercel Edge Functions

---

## Project Structure

```
mimo-travel-planner/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Main dashboard
│   │   ├── globals.css         # Tailwind + custom styles
│   │   └── api/
│   │       ├── itinerary/generate/   # POST: Generate itinerary
│   │       ├── photo/analyze/        # POST: Analyze photo
│   │       ├── prices/search/        # POST: Search prices
│   │       ├── food/recommend/       # POST: Food recommendations
│   │       ├── audio/generate/       # POST: Generate audio
│   │       └── trip/context/         # POST: Trip memory
│   ├── components/
│   │   ├── Header.tsx          # Navigation header
│   │   ├── TripWizard.tsx      # Multi-step trip creation
│   │   └── ItineraryView.tsx   # Generated itinerary display
│   └── lib/
│       ├── types.ts            # TypeScript interfaces
│       └── mimo-client.ts      # MiMo API client library
├── docs/
│   ├── PRD.md                  # Product Requirements Document
│   └── TECH_SPEC.md            # Technical Specification
├── next.config.ts
├── package.json
└── README.md
```

---

## Setup

### Prerequisites

- Node.js 22+
- npm or yarn
- MiMo API key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/mimo-travel-planner.git
   cd mimo-travel-planner
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set environment variables**
   ```bash
   # Create .env.local
   echo "MIMO_API_KEY=your_api_key_here" > .env.local
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Open browser**
   ```
   http://localhost:3000
   ```

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `MIMO_API_KEY` | Xiaomi MiMo API key | Yes |

Get your API key at: https://api.xiaomimimo.com

---

## API Endpoints

### POST /api/itinerary/generate

Generate a complete trip itinerary.

**Request Body:**
```json
{
  "destination": "Bali, Indonesia",
  "startDate": "2026-06-01",
  "endDate": "2026-06-07",
  "budget": { "amount": 2000, "currency": "USD" },
  "travelers": 2,
  "style": "mixed",
  "interests": ["beaches", "temples", "food"]
}
```

**Response:**
```json
{
  "trip": { "id": "trip_xxx", "destination": "...", ... },
  "itinerary": "Day 1: ...\nDay 2: ...",
  "tokenUsage": { "input": 500, "output": 4000, "total": 4500 }
}
```

### POST /api/photo/analyze

Analyze a travel photo.

**Request Body:**
```json
{
  "image": "data:image/jpeg;base64,...",
  "context": "What is this place?"
}
```

### POST /api/prices/search

Search real-time prices.

**Request Body:**
```json
{
  "type": "flight",
  "query": {
    "origin": "Jakarta",
    "destination": "Bali",
    "departDate": "2026-06-01",
    "passengers": 2
  }
}
```

### POST /api/food/recommend

Get food recommendations.

**Request Body:**
```json
{
  "location": "Bali, Indonesia",
  "dietary": ["vegetarian"],
  "mealType": "dinner",
  "budget": "medium"
}
```

### POST /api/audio/generate

Generate audio guide.

**Request Body:**
```json
{
  "location": "Tanah Lot Temple",
  "description": "Ancient sea temple in Bali",
  "voice": "alloy"
}
```

**Response:** Audio binary (audio/mpeg)

### POST /api/trip/context

Query trip memory with full context.

**Request Body:**
```json
{
  "tripId": "trip_xxx",
  "query": "What restaurants did you recommend for day 2?",
  "history": [...]
}
```

---

## Deployment

### Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git push origin main
   ```

2. **Import to Vercel**
   - Go to https://vercel.com/new
   - Select your repository
   - Add `MIMO_API_KEY` environment variable
   - Deploy

3. **Or use CLI**
   ```bash
   npx vercel --prod
   ```

---

## MiMo API Models Used

| Model | Purpose | Context |
|-------|---------|---------|
| `mimo-v2.5-pro` | Deep reasoning, thinking mode | Up to 1M tokens |
| `mimo-v2.5` | Multimodal (text + image), web search | Standard |
| `mimo-v2.5-tts` | Text-to-speech synthesis | Audio output |

---

## License

MIT

---

## Credits

- Powered by [Xiaomi MiMo API](https://api.xiaomimimo.com)
- Built with [Next.js](https://nextjs.org)
- Deployed on [Vercel](https://vercel.com)

---

**Part of the Xiaomi MiMo Orbit 100T Program**
