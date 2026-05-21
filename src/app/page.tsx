"use client";

import { useState } from "react";
import Header from "@/components/Header";
import TripWizard from "@/components/TripWizard";
import ItineraryView from "@/components/ItineraryView";
import type { Trip } from "@/lib/types";

export default function Home() {
  const [currentTrip, setCurrentTrip] = useState<Trip | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedItinerary, setGeneratedItinerary] = useState<string>("");

  const handleTripCreate = async (tripData: {
    destination: string;
    startDate: string;
    endDate: string;
    budget: number;
    currency: string;
    travelers: number;
    style: string;
    interests: string[];
  }) => {
    setIsGenerating(true);
    
    try {
      const response = await fetch("/api/itinerary/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tripData),
      });

      const data = await response.json();
      
      if (data.trip) {
        setCurrentTrip({
          ...data.trip,
          itinerary: [],
        } as Trip);
        setGeneratedItinerary(data.itinerary);
      }
    } catch (error) {
      console.error("Failed to generate itinerary:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    setCurrentTrip(null);
    setGeneratedItinerary("");
  };

  return (
    <div className="relative min-h-screen bg-[#050508]">
      <Header />

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Hero */}
        {!currentTrip && !isGenerating && (
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Plan Your Perfect Trip with <span className="text-amber-400">AI</span>
            </h2>
            <p className="text-sm text-gray-500 max-w-lg mx-auto">
              Intelligent travel planning powered by MiMo API. Get personalized itineraries with real-time prices, local food guides, and audio tours.
            </p>
            <div className="flex items-center justify-center gap-2 mt-4">
              <span className="tag tag-amber">mimo-v2.5-pro</span>
              <span className="tag tag-cyan">Multimodal</span>
              <span className="tag tag-green">TTS</span>
              <span className="tag tag-purple">1M Context</span>
            </div>
          </div>
        )}

        {/* Loading State */}
        {isGenerating && (
          <div className="glass-card p-8 max-w-xl mx-auto text-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center mx-auto mb-4 animate-pulse">
              <span className="text-2xl">✈️</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Generating Your Itinerary...</h3>
            <p className="text-sm text-gray-500 mb-4">
              MiMo AI is planning your perfect trip with deep reasoning and real-time data.
            </p>
            <div className="flex items-center justify-center gap-1">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full bg-amber-400 animate-bounce"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Wizard */}
        {!currentTrip && !isGenerating && <TripWizard onComplete={handleTripCreate} />}

        {/* Itinerary View */}
        {currentTrip && !isGenerating && (
          <ItineraryView
            trip={currentTrip}
            itinerary={generatedItinerary}
            onReset={handleReset}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="text-center py-6 border-t border-white/5 mt-8">
        <p className="text-xs text-gray-600">
          Powered by <span className="text-amber-500">MiMo API</span> • Xiaomi MiMo Orbit 100T Program
        </p>
      </footer>
    </div>
  );
}
