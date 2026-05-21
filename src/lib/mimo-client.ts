const MIMO_BASE_URL = "https://api.xiaomimimo.com/v1";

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

interface Tool {
  type: "function";
  function: {
    name: string;
    description: string;
    parameters?: Record<string, unknown>;
  };
}

interface ChatResponse {
  id: string;
  choices: {
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }[];
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export const MODELS = {
  REASONING: "mimo-v2.5-pro",
  MULTIMODAL: "mimo-v2.5",
  WEB_SEARCH: "mimo-v2.5",
  TTS: "mimo-v2.5-tts",
} as const;

export const PLUGINS = {
  WEB_SEARCH: {
    type: "function" as const,
    function: {
      name: "web_search",
      description: "Search the web for real-time information",
    },
  },
};

export class MiMoClient {
  private apiKey: string;
  private baseUrl: string;

  constructor(apiKey?: string) {
    this.apiKey = apiKey || process.env.MIMO_API_KEY || "";
    this.baseUrl = MIMO_BASE_URL;
  }

  async chat(options: ChatCompletionOptions): Promise<ChatResponse> {
    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: options.model,
        messages: options.messages,
        temperature: options.temperature ?? 0.7,
        max_tokens: options.max_tokens ?? 4096,
        stream: false,
        ...(options.tools && { tools: options.tools }),
        ...(options.thinking && { thinking: options.thinking }),
      }),
    });

    if (!response.ok) {
      throw new Error(`MiMo API error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  async chatStream(options: ChatCompletionOptions): Promise<ReadableStream> {
    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: options.model,
        messages: options.messages,
        temperature: options.temperature ?? 0.7,
        max_tokens: options.max_tokens ?? 4096,
        stream: true,
        ...(options.tools && { tools: options.tools }),
        ...(options.thinking && { thinking: options.thinking }),
      }),
    });

    if (!response.ok) {
      throw new Error(`MiMo API error: ${response.status} ${response.statusText}`);
    }

    return response.body!;
  }

  async tts(input: string, voice: string = "alloy"): Promise<ArrayBuffer> {
    const response = await fetch(`${this.baseUrl}/audio/speech`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: MODELS.TTS,
        input,
        voice,
      }),
    });

    if (!response.ok) {
      throw new Error(`MiMo TTS error: ${response.status} ${response.statusText}`);
    }

    return response.arrayBuffer();
  }
}

export const PROMPTS = {
  ITINERARY: `You are an expert travel planner AI. Generate detailed day-by-day itineraries.
Consider: logistics, opening hours, travel time between locations, budget constraints, weather patterns, crowd levels, and local events.
Think step by step before generating the final plan.
Output a structured itinerary with days, each containing activities with time, location, cost estimate, and tips.`,

  PHOTO_ANALYZER: `You are a travel photo analyst. When shown an image:
1. Identify the location/attraction
2. Describe key highlights and what makes it special
3. Estimate best visiting time and duration
4. Provide practical tips (cost, accessibility, what to bring)
5. Suggest photography angles and best spots`,

  PRICE_FINDER: `You are a travel price comparison agent. Search for current prices across multiple platforms.
Always include: price, platform name, key features, and cancellation policy.
Compare at least 3 sources when available. Highlight the best value option.`,

  FOOD_GUIDE: `You are a local food expert and cultural guide. Recommend authentic local cuisine considering dietary restrictions.
Include: dish name (local + English), description, price range, recommended restaurants, cultural context, and useful ordering phrases in the local language.`,

  AUDIO_GUIDE: `You are a professional city guide narrator. Create engaging, informative narrations for walking tours.
Include historical context, fun facts, and practical tips. Keep each segment 2-3 minutes when spoken aloud.
Write in a warm, conversational tone as if guiding a friend.`,

  TRIP_MEMORY: `You are a travel assistant with perfect memory of all previous conversations about this trip.
Reference past preferences and decisions. Identify patterns in the user's travel style.
Proactively suggest improvements based on accumulated context.`,
};
