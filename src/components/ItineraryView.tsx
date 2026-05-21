"use client";

import { MapPin, Calendar, Wallet, Users, Sparkles, RotateCcw, Volume2, Utensils, Camera, DollarSign } from "lucide-react";
import type { Trip } from "@/lib/types";

interface ItineraryViewProps {
  trip: Trip;
  itinerary: string;
  onReset: () => void;
}

export default function ItineraryView({ trip, itinerary, onReset }: ItineraryViewProps) {
  return (
    <div className="space-y-6">
      {/* Trip Header */}
      <div className="glass-card p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-amber-400" />
              {trip.destination}
            </h2>
            <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-gray-400">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {trip.startDate} → {trip.endDate}
              </span>
              <span className="flex items-center gap-1">
                <Wallet className="w-3.5 h-3.5" />
                {trip.budget.amount.toLocaleString()} {trip.budget.currency}
              </span>
              <span className="flex items-center gap-1">
                <Users className="w-3.5 h-3.5" />
                {trip.travelers} travelers
              </span>
            </div>
          </div>
          <button
            onClick={onReset}
            className="px-3 py-1.5 bg-gray-800/50 border border-gray-700 rounded-lg text-xs text-gray-400 hover:text-white hover:border-gray-600 flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            New Trip
          </button>
        </div>
      </div>

      {/* AI Tools */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <button className="glass-card p-4 text-left hover:border-cyan-500/20">
          <Camera className="w-5 h-5 text-cyan-400 mb-2" />
          <p className="text-xs font-medium text-white">Photo Analyzer</p>
          <p className="text-[10px] text-gray-500 mt-0.5">Analyze destination photos</p>
          <span className="tag tag-cyan mt-2">~10K tokens</span>
        </button>
        
        <button className="glass-card p-4 text-left hover:border-green-500/20">
          <DollarSign className="w-5 h-5 text-green-400 mb-2" />
          <p className="text-xs font-medium text-white">Price Finder</p>
          <p className="text-[10px] text-gray-500 mt-0.5">Compare real-time prices</p>
          <span className="tag tag-green mt-2">~8K tokens</span>
        </button>
        
        <button className="glass-card p-4 text-left hover:border-purple-500/20">
          <Utensils className="w-5 h-5 text-purple-400 mb-2" />
          <p className="text-xs font-medium text-white">Food Guide</p>
          <p className="text-[10px] text-gray-500 mt-0.5">Local cuisine & restaurants</p>
          <span className="tag tag-purple mt-2">~15K tokens</span>
        </button>
        
        <button className="glass-card p-4 text-left hover:border-amber-500/20">
          <Volume2 className="w-5 h-5 text-amber-400 mb-2" />
          <p className="text-xs font-medium text-white">Audio Guide</p>
          <p className="text-[10px] text-gray-500 mt-0.5">Narrated city tours</p>
          <span className="tag tag-amber mt-2">~3K tokens</span>
        </button>
      </div>

      {/* Generated Itinerary */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h3 className="text-sm font-semibold text-white">AI-Generated Itinerary</h3>
          <span className="tag tag-amber ml-auto">mimo-v2.5-pro</span>
        </div>
        
        <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-800/50">
          <pre className="text-xs text-gray-300 whitespace-pre-wrap font-sans leading-relaxed">
            {itinerary || "Generating itinerary..."}
          </pre>
        </div>
      </div>

      {/* Token Usage Info */}
      <div className="glass-card p-4">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-gray-400">Generated with MiMo API</span>
          </div>
          <div className="flex items-center gap-4 text-gray-500">
            <span>Model: <span className="text-cyan-400">mimo-v2.5-pro</span></span>
            <span>Thinking: <span className="text-purple-400">Enabled</span></span>
            <span>Est. Tokens: <span className="text-amber-400">~40K</span></span>
          </div>
        </div>
      </div>
    </div>
  );
}
