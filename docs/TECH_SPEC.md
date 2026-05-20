# AI Travel Planner - Technical Specification

> **Project:** AI Travel Planner
> **Version:** 1.0.0
> **Author:** Mimaa SuperAgent
> **Date:** May 2026
> **Stack:** Next.js 16 + TypeScript + Tailwind CSS v4 + Vercel

---

## 1. Architecture Overview

### System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT (Browser)                       │
│  Next.js 16 App Router + React 19 + Tailwind CSS v4     │
└─────────────────────┬───────────────────────────────────┘
                      │ HTTPS
┌─────────────────────▼───────────────────────────────────┐
│                  VERCEL EDGE NETWORK                      │
│  Static Pages (ISR) + Serverless Functions (API Routes)  │
└─────────────────────┬───────────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────────┐
│                   API LAYER (Route Handlers)              │
│                                                          │
│  /api/itinerary/generate  → mimo-v2.5-pro (thinking)    │
│  /api/photo/analyze       → mimo-v2.5 (multimodal)      │
│  /api/prices/search       → mimo-v2.5 + web_search      │
│  /api/food/recommend      → mimo-v2.5-pro + web_search  │
│  /api/audio/generate      → mimo-v2.5-tts               │
│  /api/trip/context        → mimo-v2.5-pro (1M context)  │
│                                                          │
└─────────────────────┬───────────────────────────────────┘
                      │ OpenAI-compatible REST
┌─────────────────────▼───────────────────────────────────┐
│                    MiMo API                               │
│            https://api.xiaomimimo.com/v1                  │
│                                                          │
│  Models:                                                 │
│  ├── mimo-v2.5-pro    (reasoning, thinking mode)         │
│  ├── mimo-v2.5        (multimodal, web_search)           │
│  └── mimo-v2.5-tts    (text-to-speech)                   │
│                                                          │
│  Plugins:                                                │
│  └── web_search       (real-time internet access)        │
└──────────────────────────────────────────────────────────┘
```

### Design Principles

1. **Server-first rendering** — Use React Server Components for initial load performance
2. **Progressive enhancement** — Core features work without JS, enhanced with client interactivity
3. **API-first** — All MiMo interactions through API routes (never expose keys client-side)
4. **Streaming responses** — Use SSE for long-running AI generations
5. **Graceful degradation** — Fallback UI when API is slow or unavailable

---

## 2. Tech Stack

### Core

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Framework | Next.js | 16.x | Full-stack React framework |
| Language | TypeScript | 5.x | Type safety |
| Styling | Tailwind CSS | 4.x | Utility-first CSS |
| Runtime | Node.js | 22.x | Server runtime |
| Deployment | Vercel | - | Hosting + Edge |

### UI Libraries

| Library | Purpose |
|---------|---------|
| lucide-react | Icon system |
| framer-motion | Animations & transitions |
| react-leaflet | Map integration (free, no API key) |
| recharts | Charts & data visualization |
| react-dropzone | File upload (photo analyzer) |
| date-fns | Date formatting & manipulation |

### Dev Tools

| Tool | Purpose |
|------|---------|
| ESLint | Code linting |
| Prettier | Code formatting |
| Turbopack | Dev server bundler |

---

## 3. Project Structure

```
mimo-travel-planner/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout (Inter font, dark theme)
│   │   ├── page.tsx                # Landing page / Dashboard
│   │   ├── globals.css             # Tailwind v4 imports + custom styles
│   │   ├── trip/
│   │   │   ├── new/
│   │   │   │   └── page.tsx        # New trip creation wizard
│   │   │   └── [id]/
│   │   │       ├── page.tsx        # Trip detail / itinerary view
│   │   │       ├── photos/
│   │   │       │   └── page.tsx    # Photo analyzer page
│   │   │       └── audio/
│   │   │           └── page.tsx    # Audio guide page
│   │   └── api/
│   │       ├── itinerary/
│   │       │   └── generate/
│   │       │       └── route.ts    # POST: Generate itinerary
│   │       ├── photo/
│   │       │   └── analyze/
│   │       │       └── route.ts    # POST: Analyze photo
│   │       ├── prices/
│   │       │   └── search/
│   │       │       └── route.ts    # POST: Search prices
│   │       ├── food/
│   │       │   └── recommend/
│   │       │       └── route.ts    # POST: Food recommendations
│   │       ├── audio/
│   │       │   └── generate/
│   │       │       └── route.ts    # POST: Generate audio
│   │       └── trip/
│   │           └── context/
│   │               └── route.ts    # POST: Trip context memory
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx          # Navigation header
│   │   │   ├── Sidebar.tsx         # Trip sidebar navigation
│   │   │   └── Footer.tsx          # Footer with API status
│   │   ├── trip/
│   │   │   ├── TripWizard.tsx      # Multi-step trip creation
│   │   │   ├── ItineraryView.tsx   # Day-by-day itinerary
│   │   │   ├── DayCard.tsx         # Single day card
│   │   │   ├── ActivityCard.tsx    # Activity within a day
│   │   │   └── BudgetTracker.tsx   # Budget overview
│   │   ├── ai/
│   │   │   ├── ItineraryGenerator.tsx  # AI generation UI
│   │   │   ├── PhotoAnalyzer.tsx       # Photo upload + analysis
│   │   │   ├── PriceFinder.tsx         # Price comparison UI
│   │   │   ├── FoodGuide.tsx           # Food recommendations
│   │   │   ├── AudioGuide.tsx          # Audio player + generation
│   │   │   └── TripMemory.tsx          # Context memory display
│   │   ├── ui/
│   │   │   ├── GlassCard.tsx       # Reusable glass card
│   │   │   ├── Button.tsx          # Button variants
│   │   │   ├── Input.tsx           # Form inputs
│   │   │   ├── Badge.tsx           # Status badges
│   │   │   ├── LoadingState.tsx    # Skeleton + shimmer
│   │   │   └── StreamingText.tsx   # Typewriter effect for AI
│   │   └── maps/
│   │       ├── TripMap.tsx         # Full trip map view
│   │       └── RouteOverlay.tsx    # Route between activities
│   ├── lib/
│   │   ├── mimo-client.ts          # MiMo API client (all models)
│   │   ├── types.ts                # TypeScript interfaces
│   │   ├── constants.ts            # App constants
│   │   ├── utils.ts                # Utility functions
│   │   └── prompts.ts              # System prompts for each feature
│   └── hooks/
│       ├── useTrip.ts              # Trip state management
│       ├── useStreaming.ts         # SSE streaming hook
│       └── useAudio.ts            # Audio playback hook
├── public/
│   ├── images/                     # Static images
│   └── audio/                      # Cached audio files
├── docs/
│   ├── PRD.md                      # Product Requirements
│   └── TECH_SPEC.md                # This document
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
├── package.json
└── README.md
```

---

## 4. MiMo API Integration

### 4.1 Client Library (`src/lib/mimo-client.ts`)

```typescript
const MIMO_BASE_URL = "https://api.xiaomimimo.com/v1";

interface MiMoConfig {
  apiKey: string;
  baseUrl?: string;
}

interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string | ContentPart[];
}

interface ContentPart {
  type: "text" | "image_url";
  text?: string;
  image_url?: { url: string };
}

interface ChatCompletionOptions {
  model: string;
  messages: ChatMessage[];
  temperature?: number;
  max_tokens?: number;
  stream?: boolean;
  tools?: Tool[];
  thinking?: { enabled: boolean };
}

class MiMoClient {
  private apiKey: string;
  private baseUrl: string;

  constructor(config: MiMoConfig) {
    this.apiKey = config.apiKey;
    this.baseUrl = config.baseUrl || MIMO_BASE_URL;
  }

  async chat(options: ChatCompletionOptions): Promise<ChatResponse> { ... }
  async chatStream(options: ChatCompletionOptions): AsyncGenerator<string> { ... }
  async tts(input: string, voice: string): Promise<ArrayBuffer> { ... }
}
```

### 4.2 Model Configuration

```typescript
export const MODELS = {
  // Deep reasoning - itinerary planning, food guide
  REASONING: "mimo-v2.5-pro",

  // Multimodal - photo analysis, chart reading
  MULTIMODAL: "mimo-v2.5",

  // Web search - price finder, real-time data
  WEB_SEARCH: "mimo-v2.5",

  // Text-to-speech - audio guides
  TTS: "mimo-v2.5-tts",
} as const;

export const PLUGINS = {
  WEB_SEARCH: {
    type: "function",
    function: {
      name: "web_search",
      description: "Search the web for real-time information",
    },
  },
} as const;
```

### 4.3 System Prompts (`src/lib/prompts.ts`)

```typescript
export const PROMPTS = {
  ITINERARY: `You are an expert travel planner AI. Generate detailed day-by-day itineraries.
    Consider: logistics, opening hours, travel time between locations, budget constraints,
    weather patterns, crowd levels, and local events. Think step by step.
    Output format: JSON with days[], each containing activities[], meals[], transport[].`,

  PHOTO_ANALYZER: `You are a travel photo analyst. When shown an image:
    1. Identify the location/attraction
    2. Describe key highlights
    3. Estimate best visiting time
    4. Provide practical tips (duration, cost, accessibility)
    5. Suggest photography angles`,

  PRICE_FINDER: `You are a travel price comparison agent. Search for current prices
    across multiple platforms. Always include: price, platform, booking URL, cancellation policy.
    Compare at least 3 sources when available.`,

  FOOD_GUIDE: `You are a local food expert. Recommend authentic local cuisine
    considering dietary restrictions. Include: dish name, description, price range,
    recommended restaurants, cultural context, and ordering tips in local language.`,

  AUDIO_GUIDE: `You are a professional city guide narrator. Create engaging,
    informative narrations for walking tours. Include historical context, fun facts,
    and practical tips. Keep each segment 2-3 minutes when spoken.`,

  TRIP_MEMORY: `You are a travel assistant with perfect memory. Reference all
    previous conversations about this trip. Identify patterns in user preferences.
    Proactively suggest improvements based on accumulated context.`,
};
```

---

## 5. API Route Specifications

### 5.1 POST /api/itinerary/generate

**Request:**
```typescript
interface ItineraryRequest {
  destination: string;
  startDate: string;        // ISO date
  endDate: string;          // ISO date
  budget: {
    amount: number;
    currency: string;
  };
  travelers: number;
  style: "adventure" | "culture" | "relaxation" | "food" | "mixed";
  interests: string[];      // ["temples", "beaches", "nightlife"]
  constraints?: string[];   // ["wheelchair accessible", "no early mornings"]
}
```

**Response (streamed):**
```typescript
interface ItineraryResponse {
  tripId: string;
  destination: string;
  days: ItineraryDay[];
  totalEstimatedCost: Money;
  tips: string[];
  tokenUsage: {
    input: number;
    output: number;
    thinking: number;
  };
}
```

**Implementation:**
- Enable thinking mode for complex logistics reasoning
- Stream response via SSE for real-time UI updates
- Cache common destinations for faster subsequent requests
- Estimated tokens: 40,000 per request

---

### 5.2 POST /api/photo/analyze

**Request:**
```typescript
interface PhotoAnalyzeRequest {
  image: string;            // base64 or URL
  context?: string;         // "I'm planning to visit this place"
  tripId?: string;          // Link to existing trip
}
```

**Response:**
```typescript
interface PhotoAnalyzeResponse {
  location: {
    name: string;
    city: string;
    country: string;
    coordinates?: [number, number];
  };
  highlights: string[];
  practicalInfo: {
    bestTime: string;
    duration: string;
    estimatedCost: string;
    accessibility: string;
  };
  tips: string[];
  relatedAttractions: string[];
  tokenUsage: TokenUsage;
}
```

**Implementation:**
- Accept base64 images up to 10MB
- Use mimo-v2.5 multimodal with image_url content part
- Extract GPS from EXIF if available
- Estimated tokens: 10,000 per request

---

### 5.3 POST /api/prices/search

**Request:**
```typescript
interface PriceSearchRequest {
  type: "flight" | "hotel" | "attraction" | "transport";
  query: {
    // For flights
    origin?: string;
    destination?: string;
    departDate?: string;
    returnDate?: string;
    passengers?: number;
    // For hotels
    checkIn?: string;
    checkOut?: string;
    rooms?: number;
    // For attractions
    name?: string;
    location?: string;
    date?: string;
  };
  budget?: { max: number; currency: string };
}
```

**Response:**
```typescript
interface PriceSearchResponse {
  results: PriceResult[];
  cheapest: PriceResult;
  bestValue: PriceResult;
  summary: string;
  lastUpdated: string;
  tokenUsage: TokenUsage;
}

interface PriceResult {
  platform: string;
  price: Money;
  url: string;
  rating?: number;
  cancellationPolicy: string;
  highlights: string[];
}
```

**Implementation:**
- Use web_search plugin for real-time price data
- Parse and structure results from multiple sources
- Cache results for 15 minutes
- Estimated tokens: 8,000 per request

---

### 5.4 POST /api/food/recommend

**Request:**
```typescript
interface FoodRecommendRequest {
  location: string;
  dietary: string[];        // ["vegetarian", "no-pork", "gluten-free"]
  mealType: "breakfast" | "lunch" | "dinner" | "snack" | "any";
  budget: "low" | "medium" | "high";
  preferences?: string[];   // ["street food", "fine dining", "local"]
}
```

**Response:**
```typescript
interface FoodRecommendResponse {
  dishes: LocalDish[];
  restaurants: Restaurant[];
  culturalTips: string[];
  usefulPhrases: { phrase: string; translation: string; pronunciation: string }[];
  tokenUsage: TokenUsage;
}

interface LocalDish {
  name: string;
  localName: string;
  description: string;
  priceRange: string;
  dietaryInfo: string[];
  mustTry: boolean;
}

interface Restaurant {
  name: string;
  cuisine: string;
  priceRange: string;
  rating: number;
  address: string;
  specialties: string[];
  bookingUrl?: string;
}
```

**Implementation:**
- Combine mimo-v2.5-pro reasoning with web_search for current info
- Filter by dietary restrictions strictly
- Include local language phrases
- Estimated tokens: 15,000 per request

---

### 5.5 POST /api/audio/generate

**Request:**
```typescript
interface AudioGenerateRequest {
  text: string;             // Narration text
  voice: "alloy" | "nova" | "echo" | "shimmer";
  speed?: number;           // 0.5 - 2.0
  format?: "mp3" | "ogg";
}
```

**Response:**
```typescript
// Returns audio binary stream
// Content-Type: audio/mpeg or audio/ogg
// X-Token-Usage: { input: number }
```

**Implementation:**
- Use mimo-v2.5-tts model
- Stream audio response directly to client
- Cache generated audio by content hash
- Max text length: 4096 characters per request
- Estimated tokens: 3,000 per request

---

### 5.6 POST /api/trip/context

**Request:**
```typescript
interface TripContextRequest {
  tripId: string;
  query: string;            // User's follow-up question
  history: ChatMessage[];   // Full conversation history (up to 1M tokens)
}
```

**Response:**
```typescript
interface TripContextResponse {
  answer: string;
  suggestedActions: string[];
  preferencesDetected: string[];
  tokenUsage: TokenUsage;
}
```

**Implementation:**
- Load full trip conversation into 1M context window
- Detect preference patterns across sessions
- Suggest proactive improvements
- Estimated tokens: 100,000 per request

---

## 6. Frontend Components Specification

### 6.1 Design System

**Theme:** Dark glassmorphism (consistent with CryptoMind)

```css
/* Color Palette */
--bg-primary: #050508;
--bg-card: rgba(12, 12, 20, 0.8);
--accent-primary: #06b6d4;    /* Cyan */
--accent-secondary: #8b5cf6;  /* Purple */
--accent-tertiary: #f59e0b;   /* Amber (travel theme) */
--text-primary: #e5e7eb;
--text-secondary: #9ca3af;
--border: rgba(255, 255, 255, 0.06);

/* Glass Effect */
backdrop-filter: blur(20px);
-webkit-backdrop-filter: blur(20px);
border: 1px solid rgba(255, 255, 255, 0.06);
border-radius: 20px;
box-shadow: 0 4px 30px rgba(0, 0, 0, 0.4);
```

**Typography:**
- Font: Inter (Google Fonts)
- Headings: 600-700 weight
- Body: 400 weight
- Mono: JetBrains Mono (prices, stats)

### 6.2 Key Components

#### TripWizard (Multi-step form)

```
Step 1: Where? → Destination input with autocomplete
Step 2: When? → Date range picker
Step 3: Budget → Slider + currency selector
Step 4: Style → Visual cards (Adventure/Culture/Relax/Food)
Step 5: Interests → Tag selector (multi-select)
Step 6: Generate → Loading state → Result
```

#### ItineraryView (Main dashboard)

```
┌─────────────────────────────────────────────┐
│ [Header: Trip Name + Dates + Budget]         │
├──────────────┬──────────────────────────────┤
│              │                              │
│  Day List    │    Map View                  │
│  (sidebar)   │    (Leaflet + markers)       │
│              │                              │
│  Day 1 ●     │    ┌──────────────────┐      │
│  Day 2 ○     │    │  Route overlay   │      │
│  Day 3 ○     │    │  Activity pins   │      │
│              │    └──────────────────┘      │
│              │                              │
├──────────────┴──────────────────────────────┤
│ [Selected Day Detail: Timeline + Activities] │
└─────────────────────────────────────────────┘
```

#### PhotoAnalyzer

```
┌─────────────────────────────────────────────┐
│ [Drop Zone: Upload photo]                    │
├─────────────────────────────────────────────┤
│ [Analysis Result]                            │
│  📍 Location: Tanah Lot Temple, Bali        │
│  ⏰ Best time: Sunset (5-6 PM)              │
│  💰 Entry: IDR 60,000                       │
│  📸 Tips: Shoot from south cliff            │
│  ⏱️ Duration: 1.5-2 hours                   │
├─────────────────────────────────────────────┤
│ [+ Add to Itinerary] [🗺️ Show on Map]       │
└─────────────────────────────────────────────┘
```

---

## 7. State Management

### Client State (React hooks + context)

```typescript
// Trip context provider
interface TripState {
  currentTrip: Trip | null;
  isGenerating: boolean;
  streamingContent: string;
  error: string | null;
}

// Actions
type TripAction =
  | { type: "SET_TRIP"; payload: Trip }
  | { type: "START_GENERATION" }
  | { type: "STREAM_CHUNK"; payload: string }
  | { type: "GENERATION_COMPLETE"; payload: Trip }
  | { type: "SET_ERROR"; payload: string };
```

### Server State

- No database for MVP (localStorage + API)
- Trip data stored in browser localStorage
- Conversation history maintained in memory per session
- Future: Vercel KV or Supabase for persistence

---

## 8. Performance Optimization

### Caching Strategy

| Data | Cache Duration | Method |
|------|---------------|--------|
| Generated itineraries | 24 hours | localStorage |
| Price searches | 15 minutes | In-memory (API route) |
| Audio files | 7 days | Vercel Edge Cache |
| Photo analyses | Permanent | localStorage |
| Static assets | 1 year | Vercel CDN |

### Loading States

1. **Skeleton UI** — Show card outlines immediately
2. **Streaming text** — Typewriter effect for AI responses
3. **Progress indicators** — Step-by-step for multi-stage operations
4. **Optimistic updates** — Show expected state before confirmation

### Bundle Optimization

- Dynamic imports for heavy components (Map, Charts)
- Image optimization via Next.js Image component
- Font subsetting (Inter: latin only)
- Tree-shaking unused Lucide icons

---

## 9. Error Handling

### API Error Codes

| Code | Meaning | User Message | Action |
|------|---------|--------------|--------|
| 429 | Rate limited | "AI is busy, retrying..." | Auto-retry with backoff |
| 500 | MiMo API error | "Something went wrong" | Show retry button |
| 408 | Timeout | "Taking longer than expected" | Offer to simplify request |
| 401 | Invalid API key | "Service unavailable" | Alert admin |

### Retry Strategy

```typescript
const RETRY_CONFIG = {
  maxRetries: 3,
  baseDelay: 1000,      // 1s
  maxDelay: 10000,      // 10s
  backoffFactor: 2,     // Exponential
};
```

---

## 10. Security

### API Key Protection

- MiMo API key stored in Vercel environment variables
- Never exposed to client-side code
- All API calls proxied through Next.js API routes

### Input Validation

```typescript
// Zod schemas for all API inputs
const itinerarySchema = z.object({
  destination: z.string().min(2).max(100),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  budget: z.object({
    amount: z.number().positive().max(1000000),
    currency: z.string().length(3),
  }),
  travelers: z.number().int().min(1).max(20),
  style: z.enum(["adventure", "culture", "relaxation", "food", "mixed"]),
});
```

### Rate Limiting

- 10 requests/minute per IP for generation endpoints
- 30 requests/minute per IP for search endpoints
- 5 requests/minute per IP for audio generation

---

## 11. Deployment

### Environment Variables

```env
MIMO_API_KEY=sk-xxxxxxxxxxxxxxxx
NEXT_PUBLIC_APP_URL=https://mimo-travel-planner.vercel.app
NEXT_PUBLIC_MAP_STYLE=dark
```

### Vercel Configuration

```json
{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "regions": ["iad1"],
  "functions": {
    "src/app/api/**/*.ts": {
      "maxDuration": 60
    }
  }
}
```

### CI/CD Pipeline

```
Push to main → Vercel auto-deploy → Build → Type check → Deploy
```

---

## 12. Testing Strategy

### Unit Tests

- API route handlers (mock MiMo responses)
- Utility functions (date formatting, budget calculations)
- Component rendering (React Testing Library)

### Integration Tests

- Full trip creation flow
- Photo upload + analysis pipeline
- Streaming response handling

### E2E Tests (Future)

- Playwright for critical user flows
- Visual regression testing

---

## 13. Implementation Plan

### Phase 1: Foundation (Day 1)

1. Project setup (Next.js 16, TypeScript, Tailwind v4)
2. MiMo API client library
3. Base UI components (GlassCard, Button, Input, Badge)
4. Layout (Header, Footer, responsive grid)
5. Landing page / Dashboard

### Phase 2: Core AI Features (Day 2-3)

6. Itinerary Generator (API route + UI + streaming)
7. Photo Analyzer (upload + multimodal API + results)
8. Price Finder (web_search + comparison UI)

### Phase 3: Extended Features (Day 4-5)

9. Food Guide (recommendations + local phrases)
10. Audio Guide (TTS generation + player UI)
11. Trip Memory (1M context + conversation)

### Phase 4: Polish & Deploy (Day 6)

12. Map integration (Leaflet)
13. Animations (Framer Motion)
14. Error handling & loading states
15. README + documentation
16. Production deployment

---

## 14. Token Budget Justification

### Why 1.6B Tokens?

| Scenario | Monthly Tokens |
|----------|---------------|
| 100 users × 5 trips/month × 40K tokens/itinerary | 20M |
| 100 users × 20 photos/month × 10K tokens/photo | 20M |
| 100 users × 50 price searches/month × 8K tokens | 40M |
| 100 users × 30 food queries/month × 15K tokens | 45M |
| 100 users × 20 audio guides/month × 3K tokens | 6M |
| 100 users × 10 context queries/month × 100K tokens | 100M |
| **Total** | **231M** |

With growth projection (3x in 3 months): **~700M tokens/month**

Buffer for development, testing, and spikes: **1.6B tier justified**

---

**Document Status:** Final
**Next Step:** Implementation Phase 1
