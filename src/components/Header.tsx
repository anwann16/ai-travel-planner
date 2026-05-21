"use client";

import { Plane, Wifi, Zap } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#050508]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-pink-500 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <Plane className="w-5 h-5 text-white" />
            </div>
          </div>
          <div>
            <h1 className="text-base font-bold text-white tracking-tight">TravelMind</h1>
            <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">AI Planner</p>
          </div>
        </div>

        {/* Status */}
        <div className="hidden md:flex items-center gap-5">
          <div className="flex items-center gap-2">
            <Wifi className="w-3.5 h-3.5 text-green-400" />
            <span className="text-xs text-gray-400">MiMo API</span>
            <span className="tag tag-green">Live</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-xs text-gray-400">Models</span>
            <span className="text-xs font-mono text-amber-300">4</span>
          </div>
        </div>

        {/* Mobile */}
        <div className="md:hidden flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs text-green-400">Live</span>
        </div>
      </div>
    </header>
  );
}
