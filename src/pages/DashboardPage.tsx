import React, { useState } from 'react';
import {
  Calendar, Sun, Navigation, Sparkles, Bus, Clock, Check,
  ChevronRight, ArrowRight, TrendingDown, Leaf, Award, Search,
  RefreshCw, MapPin
} from 'lucide-react';
import type { Page } from '../components/layout/Navbar';

interface DashboardPageProps {
  onNavigate: (page: Page) => void;
  isEvening: boolean;
  setIsEvening: (val: boolean) => void;
  onSelectJourney: (id: string) => void;
}

export default function DashboardPage({
  onNavigate,
  isEvening,
  setIsEvening,
  onSelectJourney,
}: DashboardPageProps) {

  const handleSmartReserve = () => {
    onSelectJourney('bus_shivneri'); // Shivaneri or Kolhapur->Pune mock
    onNavigate('compare');
  };

  return (
    <div className="pt-20 pb-12 min-h-screen" style={{ background: 'var(--background)' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        {/* ── Demo Morning/Evening Toggle Toggle Header ── */}
        <div className="mb-6 pt-4 flex justify-between items-center bg-white/5 border border-white/10 rounded-2xl p-3">
          <span className="text-xs font-semibold text-white/50">DEMO CONTEXT FLOW CONTROLLER:</span>
          <div className="flex gap-2">
            <button
              onClick={() => setIsEvening(false)}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${!isEvening ? 'bg-blue-600 text-white' : 'bg-white/5 text-white/40'}`}
            >
              ☀️ Morning Commute
            </button>
            <button
              onClick={() => setIsEvening(true)}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${isEvening ? 'bg-violet-600 text-white animate-pulse' : 'bg-white/5 text-white/40'}`}
            >
              🌙 Evening Return
            </button>
          </div>
        </div>

        {/* ── Welcome Header ── */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--foreground)' }}>
                {isEvening ? 'Good Evening, Shrutika 🌙' : 'Good Morning, Shrutika 👋'}
              </h1>
              <p className="text-sm" style={{ color: 'var(--foreground-muted)' }}>
                Monday, July 7, 2026 · Sanjay Ghodawat University student profile
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => onNavigate('search')}
                className="btn-primary text-sm rounded-2xl"
              >
                <Search size={14} /> Search Custom Route
              </button>
            </div>
          </div>
        </div>

        {/* ── Commute Context Panel ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Next Event', val: isEvening ? 'No classes left' : 'Today\'s Class (9:30 AM)', sub: isEvening ? 'Done for the day' : 'CS-402 Lab', color: '#2563EB', icon: <Calendar size={18} /> },
            { label: 'Weather', val: isEvening ? 'Clear 22°C' : 'Sunny 26°C', sub: 'Low wind', color: '#10B981', icon: <Sun size={18} /> },
            { label: 'Traffic Conditions', val: isEvening ? '🟢 Medium' : '🟢 Low', sub: 'Expressway clear', color: '#22D3EE', icon: <Navigation size={18} /> },
            { label: 'Rec. Departure', val: isEvening ? '05:30 PM' : '08:15 AM', sub: 'Arrive 15m early', color: '#F59E0B', icon: <Clock size={18} /> },
          ].map((stat, i) => (
            <div key={i} className="card p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3 text-white/40">
                <span className="text-[10px] uppercase font-bold tracking-wider">{stat.label}</span>
                <span style={{ color: stat.color }}>{stat.icon}</span>
              </div>
              <div>
                <div className="text-sm font-bold text-white">{stat.val}</div>
                <div className="text-[10px] text-white/40 mt-0.5">{stat.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Main Commuter Content ── */}
        <div className="space-y-6">

          {/* 🧠 Smart Daily Commute Card */}
          <div
            className="rounded-3xl p-6 relative overflow-hidden"
            style={{
              background: 'linear-gradient(145deg, #0B1830 0%, #0F2351 100%)',
              border: '1px solid rgba(37,99,235,0.35)',
              boxShadow: '0 24px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(37,99,235,0.15), inset 0 1px 0 rgba(255,255,255,0.05)'
            }}
          >
            {/* Card glow effect */}
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none"
              style={{ background: 'radial-gradient(circle, #2563EB, transparent)' }} />

            <div className="relative z-10 space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles size={16} className="text-cyan-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Smart Daily Commute</span>
                </div>
                <span className="badge text-[9px] px-2 py-0.5" style={{ background: 'rgba(34,211,238,0.15)', color: '#22D3EE' }}>98% AI Confidence</span>
              </div>

              {/* Commute Route */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🏠</span>
                  <div>
                    <div className="text-white font-bold text-sm">{isEvening ? 'SGU Campus' : 'Sangli'}</div>
                    <div className="text-[10px] text-white/40">{isEvening ? 'College' : 'Home'}</div>
                  </div>
                </div>
                <div className="flex-1 h-px border-t border-dashed border-white/20 relative">
                  <span className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/30 text-[10px] bg-[#0c1c38] px-2">30 KM</span>
                </div>
                <div className="flex items-center gap-2 text-right">
                  <div>
                    <div className="text-white font-bold text-sm">{isEvening ? 'Sangli' : 'SGU Campus'}</div>
                    <div className="text-[10px] text-white/40">{isEvening ? 'Home' : 'College'}</div>
                  </div>
                  <span className="text-lg">🏫</span>
                </div>
              </div>

              <div className="h-px bg-white/5" />

              {/* Recommended Bus Stats */}
              <div className="grid grid-cols-4 gap-2 text-center">
                <div>
                  <div className="text-white/40 text-[9px] uppercase tracking-wider mb-1">Recommended Bus</div>
                  <div className="text-white text-xs font-bold">{isEvening ? 'Kolhapur → Sangli' : 'Kolhapur → Pune'}</div>
                </div>
                <div>
                  <div className="text-white/40 text-[9px] uppercase tracking-wider mb-1">Live ETA</div>
                  <div className="text-cyan-400 text-sm font-extrabold">{isEvening ? '9 mins' : '12 mins'}</div>
                </div>
                <div>
                  <div className="text-white/40 text-[9px] uppercase tracking-wider mb-1">Seats Available</div>
                  <div className="text-green-400 text-sm font-extrabold">{isEvening ? '22 left' : '16 left'}</div>
                </div>
                <div>
                  <div className="text-white/40 text-[9px] uppercase tracking-wider mb-1">Fare</div>
                  <div className="text-white text-sm font-extrabold">₹35</div>
                </div>
              </div>

              {/* Primary Actions */}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleSmartReserve}
                  className="flex-1 btn-primary py-3 rounded-2xl justify-center font-bold text-xs shadow-lg"
                >
                  Reserve Seat <ArrowRight size={14} />
                </button>
                <button
                  onClick={() => onNavigate('tracking')}
                  className="btn-secondary py-3 px-5 rounded-2xl text-xs"
                >
                  Track Live
                </button>
              </div>
            </div>
          </div>

          {/* AI Recommendation Dialog Bubble */}
          <div className="card p-5 relative overflow-hidden">
            <div className="flex items-start gap-4">
              <div
                className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0"
                style={{ background: 'rgba(37,99,235,0.12)', color: 'var(--primary)' }}
              >
                <Sparkles size={18} />
              </div>
              <div className="flex-1 space-y-3">
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-xs font-bold text-white">YatraX AI Copilot</span>
                    <span className="text-[9px] text-white/30">Just now</span>
                  </div>
                  <p className="text-xs leading-relaxed text-white/70">
                    {isEvening
                      ? "Good evening! SGU classes are done. Traffic on Sangli corridor is moderate. Your regular return bus is arriving at the gate in 9 minutes. Would you like to reserve your favorite front-row seat?"
                      : "Good morning! Your regular bus is arriving at Vishrambag stop in 12 minutes. Traffic is lower than usual. Would you like to reserve your usual window seat (12A)?"
                    }
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleSmartReserve}
                    className="px-3.5 py-1.5 rounded-xl text-[10px] font-bold text-[#060e1f] bg-cyan-400 hover:opacity-90 transition-all"
                  >
                    Quick Reserve
                  </button>
                  <button
                    onClick={() => onNavigate('compare')}
                    className="px-3.5 py-1.5 rounded-xl text-[10px] font-semibold text-white/70 hover:bg-white/5 border border-white/10 transition-all"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
