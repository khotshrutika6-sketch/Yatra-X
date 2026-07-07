import React, { useState } from 'react';
import {
  MapPin, Calendar, Clock, Users, Accessibility, Search,
  Mic, Trash2, Star, ArrowRight, Zap, RefreshCw
} from 'lucide-react';
import type { Page } from '../components/layout/Navbar';
import { POPULAR_ROUTES, JOURNEY_OPTIONS } from '../data/journeys';
import { RECENT_SEARCHES } from '../data/dashboard';

interface SearchPageProps {
  onNavigate: (page: Page) => void;
  setSearchParams: (params: any) => void;
}

export default function SearchPage({ onNavigate, setSearchParams }: SearchPageProps) {
  const [from, setFrom] = useState('Pune');
  const [to, setTo] = useState('Mumbai');
  const [date, setDate] = useState('2026-07-08');
  const [time, setTime] = useState('06:00');
  const [passengers, setPassengers] = useState(1);
  const [transportMode, setTransportMode] = useState<string>('all');
  const [accessibility, setAccessibility] = useState(false);
  const [voiceActive, setVoiceActive] = useState(false);
  const [voiceText, setVoiceText] = useState('Listening for details...');

  const handleSwap = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({ from, to, date, time, passengers, transportMode, accessibility });
    onNavigate('compare');
  };

  const triggerVoiceSearch = () => {
    setVoiceActive(true);
    setVoiceText('Listening for origin and destination...');
    setTimeout(() => {
      setVoiceText('Recognized: "Find a bus from Kolhapur to Pune tomorrow morning"');
      setTimeout(() => {
        setFrom('Kolhapur');
        setTo('Pune');
        setDate('2026-07-08');
        setTransportMode('bus');
        setVoiceActive(false);
      }, 1500);
    }, 2000);
  };

  return (
    <div className="pt-20 pb-12 min-h-screen" style={{ background: 'var(--background)' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center mb-10 pt-6">
          <h1 className="text-3xl sm:text-4xl font-black mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Where is your next <span className="gradient-text">journey</span>?
          </h1>
          <p className="text-sm" style={{ color: 'var(--foreground-muted)' }}>
            Compare trains, buses, metros, and cabs side-by-side.
          </p>
        </div>

        {/* Search Form Card */}
        <div className="glass-card p-6 sm:p-8 mb-8">
          <form onSubmit={handleSearch} className="space-y-6">
            
            {/* Origin & Destination Input Row */}
            <div className="grid grid-cols-1 md:grid-cols-9 gap-4 items-center">
              
              {/* From */}
              <div className="md:col-span-4 relative">
                <label className="text-[10px] uppercase font-bold tracking-wider block mb-1.5" style={{ color: 'var(--foreground-muted)' }}>
                  Origin
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                  <input
                    type="text"
                    required
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    placeholder="Enter city or terminal"
                    className="input-base pl-10"
                  />
                </div>
              </div>

              {/* Swap Button */}
              <div className="md:col-span-1 flex justify-center pt-4 md:pt-0">
                <button
                  type="button"
                  onClick={handleSwap}
                  className="w-10 h-10 rounded-xl flex items-center justify-center border hover:scale-105 active:scale-95 transition-all"
                  style={{ background: 'var(--muted)', borderColor: 'var(--border)' }}
                >
                  <RefreshCw size={16} style={{ color: 'var(--primary)' }} />
                </button>
              </div>

              {/* To */}
              <div className="md:col-span-4 relative">
                <label className="text-[10px] uppercase font-bold tracking-wider block mb-1.5" style={{ color: 'var(--foreground-muted)' }}>
                  Destination
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                  <input
                    type="text"
                    required
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    placeholder="Enter city or terminal"
                    className="input-base pl-10"
                  />
                </div>
              </div>

            </div>

            {/* Date, Time, Passengers Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Date */}
              <div>
                <label className="text-[10px] uppercase font-bold tracking-wider block mb-1.5" style={{ color: 'var(--foreground-muted)' }}>
                  Departure Date
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="input-base pl-10"
                  />
                </div>
              </div>

              {/* Time */}
              <div>
                <label className="text-[10px] uppercase font-bold tracking-wider block mb-1.5" style={{ color: 'var(--foreground-muted)' }}>
                  Preferred Time
                </label>
                <div className="relative">
                  <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                  <input
                    type="time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="input-base pl-10"
                  />
                </div>
              </div>

              {/* Passengers */}
              <div>
                <label className="text-[10px] uppercase font-bold tracking-wider block mb-1.5" style={{ color: 'var(--foreground-muted)' }}>
                  Passengers
                </label>
                <div className="relative">
                  <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                  <select
                    value={passengers}
                    onChange={(e) => setPassengers(Number(e.target.value))}
                    className="input-base pl-10"
                  >
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Traveller' : 'Travellers'}</option>
                    ))}
                  </select>
                </div>
              </div>

            </div>

            {/* Transport Prefs & Voice search */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              
              {/* Transport Filter Pills */}
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider block mb-2" style={{ color: 'var(--foreground-muted)' }}>
                  Preferred Transport
                </span>
                <div className="flex gap-1.5">
                  {['all', 'train', 'bus', 'cab'].map(mode => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setTransportMode(mode)}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all"
                      style={{
                        background: transportMode === mode ? 'var(--primary)' : 'var(--muted)',
                        color: transportMode === mode ? 'white' : 'var(--foreground-muted)',
                        border: '1px solid var(--border)'
                      }}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              {/* Accessibility Toggle */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAccessibility(!accessibility)}
                  className={`w-10 h-6 rounded-full p-1 transition-colors duration-200 focus:outline-none ${accessibility ? 'bg-blue-600' : 'bg-zinc-700'}`}
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${accessibility ? 'translate-x-4' : 'translate-x-0'}`} />
                </button>
                <div>
                  <div className="text-xs font-bold flex items-center gap-1">
                    <Accessibility size={13} className="text-blue-500" />
                    Accessibility Mode
                  </div>
                  <span className="text-[10px]" style={{ color: 'var(--foreground-muted)' }}>Prefer wheelchair accessible routes</span>
                </div>
              </div>

            </div>

            {/* Submit & Voice Buttons */}
            <div className="flex gap-3 pt-2">
              
              {/* Voice Trigger */}
              <button
                type="button"
                onClick={triggerVoiceSearch}
                className="w-12 h-12 rounded-2xl flex items-center justify-center border hover:scale-105 active:scale-95 transition-all relative shrink-0"
                style={{ background: 'var(--muted)', borderColor: 'var(--border)' }}
                title="Voice Search"
              >
                <Mic size={18} style={{ color: 'var(--primary)' }} />
                {voiceActive && (
                  <span className="absolute inset-0 rounded-2xl border-2 border-blue-500 animate-ping opacity-75" />
                )}
              </button>

              {/* Search Submit */}
              <button
                type="submit"
                className="flex-1 btn-primary py-3.5 rounded-2xl justify-center font-bold"
              >
                <Search size={18} />
                Find AI Commute Options
              </button>

            </div>

          </form>
        </div>

        {/* Voice Dialog Overlay */}
        {voiceActive && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="glass-card max-w-sm w-full p-6 text-center">
              <div className="relative w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center mx-auto mb-4 animate-glow">
                <Mic size={24} className="text-white" />
                <span className="absolute inset-0 rounded-full border border-blue-500 animate-pulse-ring" />
              </div>
              <h3 className="font-bold text-base mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Listening for Search</h3>
              <p className="text-xs" style={{ color: 'var(--foreground-muted)' }}>{voiceText}</p>
              <button
                onClick={() => setVoiceActive(false)}
                className="mt-6 btn-secondary text-xs py-2 px-4 rounded-xl"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Bottom Recommendations / Recent searches Grid */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* Recent Searches */}
          <div className="card p-6">
            <h2 className="font-bold text-sm mb-4 uppercase tracking-wider text-white/50" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Recent Searches
            </h2>
            <div className="space-y-3">
              {RECENT_SEARCHES.map((s, idx) => (
                <div
                  key={idx}
                  onClick={() => { setFrom(s.from); setTo(s.to); }}
                  className="flex items-center justify-between p-3.5 rounded-xl cursor-pointer hover:bg-white/5 border border-transparent hover:border-white/5 transition-all"
                  style={{ background: 'var(--muted)' }}
                >
                  <div className="flex items-center gap-2">
                    <Clock size={14} style={{ color: 'var(--foreground-muted)' }} />
                    <span className="text-sm font-semibold">{s.from} → {s.to}</span>
                  </div>
                  <span className="text-xs" style={{ color: 'var(--foreground-muted)' }}>{s.date}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Popular destinations */}
          <div className="card p-6">
            <h2 className="font-bold text-sm mb-4 uppercase tracking-wider text-white/50" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Popular Corridor Routes
            </h2>
            <div className="space-y-3">
              {POPULAR_ROUTES.slice(0, 4).map((r, idx) => (
                <div
                  key={idx}
                  onClick={() => { setFrom(r.from); setTo(r.to); }}
                  className="flex items-center justify-between p-3.5 rounded-xl cursor-pointer hover:bg-white/5 border border-transparent hover:border-white/5 transition-all"
                  style={{ background: 'var(--muted)' }}
                >
                  <div className="flex items-center gap-2">
                    <Zap size={14} className="text-amber-500" />
                    <span className="text-sm font-semibold">{r.from} → {r.to}</span>
                  </div>
                  <span className="text-xs font-semibold badge badge-blue">{r.count}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
