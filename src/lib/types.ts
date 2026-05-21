export interface Trip {
  id: string;
  destination: string;
  startDate: string;
  endDate: string;
  budget: Budget;
  travelers: number;
  style: TravelStyle;
  interests: string[];
  itinerary: ItineraryDay[];
  status: "planning" | "active" | "completed";
  createdAt: string;
}

export interface Budget {
  amount: number;
  currency: string;
}

export type TravelStyle = "adventure" | "culture" | "relaxation" | "food" | "mixed";

export interface ItineraryDay {
  date: string;
  dayNumber: number;
  activities: Activity[];
  meals: Meal[];
  notes: string;
}

export interface Activity {
  id: string;
  name: string;
  type: "attraction" | "experience" | "leisure" | "transport";
  location: string;
  startTime: string;
  endTime: string;
  estimatedCost: number;
  currency: string;
  description: string;
  tips: string[];
}

export interface Meal {
  type: "breakfast" | "lunch" | "dinner" | "snack";
  suggestion: string;
  location: string;
  estimatedCost: number;
  currency: string;
}

export interface PhotoAnalysis {
  location: {
    name: string;
    city: string;
    country: string;
  };
  highlights: string[];
  practicalInfo: {
    bestTime: string;
    duration: string;
    estimatedCost: string;
    accessibility: string;
  };
  tips: string[];
}

export interface PriceResult {
  platform: string;
  price: number;
  currency: string;
  url: string;
  rating?: number;
  cancellationPolicy: string;
  highlights: string[];
}

export interface FoodRecommendation {
  dishes: LocalDish[];
  restaurants: Restaurant[];
  culturalTips: string[];
  phrases: { phrase: string; translation: string; pronunciation: string }[];
}

export interface LocalDish {
  name: string;
  localName: string;
  description: string;
  priceRange: string;
  dietaryInfo: string[];
  mustTry: boolean;
}

export interface Restaurant {
  name: string;
  cuisine: string;
  priceRange: string;
  rating: number;
  address: string;
  specialties: string[];
}

export interface TokenUsage {
  input: number;
  output: number;
  total: number;
}
