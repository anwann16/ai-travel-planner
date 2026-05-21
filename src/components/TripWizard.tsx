"use client";

import { MapPin, Calendar, Users, Wallet, Sparkles, Loader2 } from "lucide-react";
import { useState } from "react";

const travelStyles = [
  { id: "adventure", label: "Adventure", emoji: "🏔️", desc: "Hiking, outdoor activities" },
  { id: "culture", label: "Culture", emoji: "🏛️", desc: "Museums, historical sites" },
  { id: "relaxation", label: "Relaxation", emoji: "🏖️", desc: "Beaches, spas, resorts" },
  { id: "food", label: "Food & Culinary", emoji: "🍜", desc: "Local cuisine, food tours" },
  { id: "mixed", label: "Mixed", emoji: "✨", desc: "A bit of everything" },
];

const interestOptions = [
  "Temples", "Beaches", "Mountains", "Nightlife", "Shopping", 
  "Photography", "Wildlife", "History", "Art", "Local Markets"
];

interface TripWizardProps {
  onComplete: (trip: TripData) => void;
}

interface TripData {
  destination: string;
  startDate: string;
  endDate: string;
  budget: number;
  currency: string;
  travelers: number;
  style: string;
  interests: string[];
}

export default function TripWizard({ onComplete }: TripWizardProps) {
  const [step, setStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [data, setData] = useState<TripData>({
    destination: "",
    startDate: "",
    endDate: "",
    budget: 2000,
    currency: "USD",
    travelers: 2,
    style: "mixed",
    interests: [],
  });

  const nextStep = () => setStep((s) => Math.min(s + 1, 6));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const toggleInterest = (interest: string) => {
    setData((d) => ({
      ...d,
      interests: d.interests.includes(interest)
        ? d.interests.filter((i) => i !== interest)
        : [...d.interests, interest],
    }));
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      onComplete(data);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="glass-card p-6 max-w-xl mx-auto">
      {/* Progress */}
      <div className="flex items-center gap-1 mb-6">
        {[1, 2, 3, 4, 5, 6].map((s) => (
          <div
            key={s}
            className={`flex-1 h-1 rounded-full ${
              s <= step ? "bg-amber-400" : "bg-gray-700"
            }`}
          />
        ))}
      </div>

      {/* Step 1: Destination */}
      {step === 1 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Where do you want to go?</h3>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              value={data.destination}
              onChange={(e) => setData({ ...data, destination: e.target.value })}
              placeholder="Bali, Tokyo, Paris..."
              className="w-full pl-10 pr-4 py-3 bg-gray-900/50 border border-gray-700/50 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:border-amber-500/50"
            />
          </div>
          <button
            onClick={nextStep}
            disabled={!data.destination}
            className="w-full py-3 bg-gradient-to-r from-amber-600/20 to-orange-600/20 border border-amber-500/30 rounded-xl text-amber-300 font-medium hover:border-amber-400/50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      )}

      {/* Step 2: Dates */}
      {step === 2 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">When are you traveling?</h3>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Start Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="date"
                  value={data.startDate}
                  onChange={(e) => setData({ ...data, startDate: e.target.value })}
                  className="w-full pl-9 pr-3 py-2.5 bg-gray-900/50 border border-gray-700/50 rounded-lg text-white text-sm focus:outline-none focus:border-amber-500/50"
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">End Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="date"
                  value={data.endDate}
                  onChange={(e) => setData({ ...data, endDate: e.target.value })}
                  className="w-full pl-9 pr-3 py-2.5 bg-gray-900/50 border border-gray-700/50 rounded-lg text-white text-sm focus:outline-none focus:border-amber-500/50"
                />
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={prevStep} className="flex-1 py-2.5 border border-gray-700 rounded-xl text-gray-400">
              Back
            </button>
            <button
              onClick={nextStep}
              disabled={!data.startDate || !data.endDate}
              className="flex-1 py-2.5 bg-amber-600/20 border border-amber-500/30 rounded-xl text-amber-300 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Budget */}
      {step === 3 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">What&apos;s your budget?</h3>
          <div className="relative">
            <Wallet className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="number"
              value={data.budget}
              onChange={(e) => setData({ ...data, budget: parseInt(e.target.value) || 0 })}
              className="w-full pl-10 pr-20 py-3 bg-gray-900/50 border border-gray-700/50 rounded-xl text-white text-lg font-mono focus:outline-none focus:border-amber-500/50"
            />
            <select
              value={data.currency}
              onChange={(e) => setData({ ...data, currency: e.target.value })}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-gray-800 border border-gray-700 rounded-lg px-2 py-1 text-sm text-gray-300"
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="IDR">IDR</option>
              <option value="SGD">SGD</option>
            </select>
          </div>
          <input
            type="range"
            min="500"
            max="10000"
            step="100"
            value={data.budget}
            onChange={(e) => setData({ ...data, budget: parseInt(e.target.value) })}
            className="w-full accent-amber-500"
          />
          <div className="flex gap-2">
            <button onClick={prevStep} className="flex-1 py-2.5 border border-gray-700 rounded-xl text-gray-400">
              Back
            </button>
            <button onClick={nextStep} className="flex-1 py-2.5 bg-amber-600/20 border border-amber-500/30 rounded-xl text-amber-300">
              Next
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Travelers */}
      {step === 4 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">How many travelers?</h3>
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => setData({ ...data, travelers: Math.max(1, data.travelers - 1) })}
              className="w-12 h-12 rounded-xl bg-gray-800 border border-gray-700 text-white text-xl hover:border-amber-500/50"
            >
              -
            </button>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-amber-400" />
              <span className="text-3xl font-bold text-white font-mono">{data.travelers}</span>
            </div>
            <button
              onClick={() => setData({ ...data, travelers: Math.min(20, data.travelers + 1) })}
              className="w-12 h-12 rounded-xl bg-gray-800 border border-gray-700 text-white text-xl hover:border-amber-500/50"
            >
              +
            </button>
          </div>
          <div className="flex gap-2">
            <button onClick={prevStep} className="flex-1 py-2.5 border border-gray-700 rounded-xl text-gray-400">
              Back
            </button>
            <button onClick={nextStep} className="flex-1 py-2.5 bg-amber-600/20 border border-amber-500/30 rounded-xl text-amber-300">
              Next
            </button>
          </div>
        </div>
      )}

      {/* Step 5: Style */}
      {step === 5 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">What&apos;s your travel style?</h3>
          <div className="grid grid-cols-2 gap-2">
            {travelStyles.map((style) => (
              <button
                key={style.id}
                onClick={() => setData({ ...data, style: style.id })}
                className={`p-3 rounded-xl border text-left transition-all ${
                  data.style === style.id
                    ? "bg-amber-500/10 border-amber-500/30"
                    : "bg-gray-900/30 border-gray-700/50 hover:border-gray-600"
                }`}
              >
                <span className="text-xl">{style.emoji}</span>
                <p className="text-sm font-medium text-white mt-1">{style.label}</p>
                <p className="text-[10px] text-gray-500">{style.desc}</p>
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={prevStep} className="flex-1 py-2.5 border border-gray-700 rounded-xl text-gray-400">
              Back
            </button>
            <button onClick={nextStep} className="flex-1 py-2.5 bg-amber-600/20 border border-amber-500/30 rounded-xl text-amber-300">
              Next
            </button>
          </div>
        </div>
      )}

      {/* Step 6: Interests + Generate */}
      {step === 6 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">What are you interested in?</h3>
          <div className="flex flex-wrap gap-2">
            {interestOptions.map((interest) => (
              <button
                key={interest}
                onClick={() => toggleInterest(interest)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  data.interests.includes(interest)
                    ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                    : "bg-gray-800/50 text-gray-400 border border-gray-700/50 hover:border-gray-600"
                }`}
              >
                {interest}
              </button>
            ))}
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={prevStep} className="flex-1 py-2.5 border border-gray-700 rounded-xl text-gray-400">
              Back
            </button>
            <button
              onClick={handleGenerate}
              disabled={isGenerating || data.interests.length === 0}
              className="flex-1 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl text-white font-medium flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Generate Itinerary
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
