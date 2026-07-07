import React, { useState, useEffect } from 'react';
import { ArrowLeft, Radio, Shield, Bell, CheckCircle, Navigation, MapPin } from 'lucide-react';
import type { Page } from '../components/layout/Navbar';

interface TrackingPageProps {
  onNavigate: (page: Page) => void;
  selectedSeat: string;
}

export default function TrackingPage({ onNavigate, selectedSeat }: TrackingPageProps) {
  const [eta, setEta] = useState(15);
  const [progress, setProgress] = useState(42);
  const [busPos, setBusPos] = useState(130);
  const [currentStop, setCurrentStop] = useState('Vishrambag');
  const [nextStop, setNextStop] = useState('Ashta');
  const [showArrivalAlert, setShowArrivalAlert] = useState(false);

  useEffect(() => {
    // Speed dial interval loop simulating live trip progress
    const timer = setInterval(() => {
      // Move bus dot along path
      setBusPos(p => {
        const next = p >= 350 ? 50 : p + 2;
        
        // Dynamic stop updates based on coordinates
        if (next < 150) {
          setCurrentStop('Vishrambag');
          setNextStop('Ashta');
        } else if (next >= 150 && next < 280) {
          setCurrentStop('Ashta');
          setNextStop('SGU Campus');
        } else if (next >= 280) {
          setCurrentStop('SGU Campus');
          setNextStop('Arrived');
          setShowArrivalAlert(true);
        }
        return next;
      });

      // Progress percentages
      setProgress(p => (p >= 100 ? 10 : p + 0.6));

      // Decrease ETA
      setEta(e => (e <= 1 ? 15 : e - 1));

    }, 800);

    return () => clearInterval(timer);
  }, []);

  const handleEndJourney = () => {
    setShowArrivalAlert(false);
    onNavigate('dashboard'); // Takes back to Dashboard which we will switch to evening mode!
  };

  return (
    <div className="pt-20 pb-12 min-h-screen" style={{ background: 'var(--background)' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-6 pt-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('dashboard')}
              className="w-10 h-10 rounded-xl flex items-center justify-center border hover:scale-105 transition-all text-white/50"
              style={{ background: 'var(--muted)', borderColor: 'var(--border)' }}
            >
              <ArrowLeft size={16} />
            </button>
            <div>
              <h1 className="text-xl font-black text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Live Journey Tracking
              </h1>
              <p className="text-xs text-white/40">Seat: {selectedSeat || '12A'} · Kolhapur → Pune Bus</p>
            </div>
          </div>
          <span className="badge badge-blue animate-pulse flex items-center gap-1">
            <Radio size={10} /> Active GPS
          </span>
        </div>

        <div className="grid md:grid-cols-3 gap-6">

          {/* Map area (2/3) */}
          <div className="md:col-span-2 space-y-6">
            
            {/* The SVG Map frame */}
            <div
              className="rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between"
              style={{ height: '320px', background: '#081125', border: '1px solid rgba(37,99,235,0.2)' }}
            >
              {/* Map background patterns */}
              <div className="absolute inset-0 opacity-15 pointer-events-none">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="mapGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(37,99,235,0.15)" strokeWidth="0.8" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#mapGrid)" />
                </svg>
              </div>

              {/* Header inside map */}
              <div className="relative z-10 flex justify-between text-[10px] font-semibold text-white/40">
                <span>SANGLI ↔ SGU ROUTE</span>
                <span className="text-cyan-400">ETA {eta} mins</span>
              </div>

              {/* Render Animated SVG Path */}
              <div className="absolute inset-0 flex items-center justify-center p-6">
                <svg className="w-full h-full" viewBox="0 0 400 200">
                  {/* The corridor road path */}
                  <path d="M 50,130 C 150,130 180,70 280,60 C 330,55 360,80 370,90" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="12" strokeLinecap="round" />
                  <path d="M 50,130 C 150,130 180,70 280,60 C 330,55 360,80 370,90" fill="none" stroke="rgba(37,99,235,0.15)" strokeWidth="4" strokeLinecap="round" />
                  <path d="M 50,130 C 150,130 180,70 280,60 C 330,55 360,80 370,90" fill="none" stroke="linear-gradient(90deg, #2563EB, #22D3EE)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="6 3" className="animate-flow" />

                  {/* Stops markers */}
                  {/* Origin */}
                  <circle cx="50" cy="130" r="5" fill="#22D3EE" />
                  <circle cx="50" cy="130" r="10" fill="none" stroke="#22D3EE" strokeWidth="1" opacity="0.3" />

                  {/* Mid stops */}
                  <circle cx="170" cy="95" r="4" fill="#8B5CF6" />
                  <circle cx="280" cy="60" r="4" fill="#8B5CF6" />

                  {/* SGU destination */}
                  <circle cx="370" cy="90" r="5" fill="#EF4444" />
                  <circle cx="370" cy="90" r="12" fill="none" stroke="#EF4444" strokeWidth="1" opacity="0.4" className="animate-mapPulse" />

                  {/* Dynamic bus point */}
                  <g transform={`translate(${busPos}, ${busPos >= 280 ? 60 + (busPos - 280) * 0.33 : busPos >= 150 ? 130 - (busPos - 150) * 0.53 : 130})`}>
                    <rect x="-10" y="-7" width="20" height="14" rx="3" fill="#2563EB" />
                    <rect x="-7" y="-5" width="5" height="5" rx="0.8" fill="white" opacity="0.7" />
                    <rect x="2" y="-5" width="5" height="5" rx="0.8" fill="white" opacity="0.7" />
                    <circle cx="-5" cy="7" r="2" fill="black" />
                    <circle cx="5" cy="7" r="2" fill="black" />
                    <circle cx="0" cy="0" r="14" fill="none" stroke="#2563EB" strokeWidth="1" opacity="0.25" className="animate-pulse" />
                  </g>
                </svg>
              </div>

              {/* Footer info inside map */}
              <div className="relative z-10 flex justify-between text-xs text-white/50">
                <span className="flex items-center gap-1"><MapPin size={12} className="text-cyan-400" /> Sangli</span>
                <span className="flex items-center gap-1"><MapPin size={12} className="text-red-400" /> SGU campus</span>
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-4">
              <div className="card p-3 text-center">
                <div className="text-white/40 text-[9px] uppercase tracking-wider mb-0.5">ETA Remaining</div>
                <div key={eta} className="text-white text-sm font-extrabold animate-fade-in">{eta} min</div>
              </div>
              <div className="card p-3 text-center">
                <div className="text-white/40 text-[9px] uppercase tracking-wider mb-0.5">Current stop</div>
                <div className="text-white text-sm font-extrabold truncate">{currentStop}</div>
              </div>
              <div className="card p-3 text-center">
                <div className="text-white/40 text-[9px] uppercase tracking-wider mb-0.5">Next Stop</div>
                <div className="text-cyan-400 text-sm font-extrabold truncate">{nextStop}</div>
              </div>
            </div>

          </div>

          {/* Right itinerary stats panel (1/3) */}
          <div className="space-y-4">
            
            {/* Route Timeline stops list */}
            <div className="card p-5">
              <h3 className="font-bold text-xs uppercase tracking-wider text-white/40 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Corridor Timeline
              </h3>
              <div className="relative pl-5 space-y-4 text-xs">
                <div className="absolute left-2.5 top-1 bottom-1 w-px bg-white/10" />

                {[
                  { name: 'Sangli Stop', label: 'Departed 08:15 AM', passed: true },
                  { name: 'Vishrambag Stop', label: 'Departed 08:24 AM', passed: true },
                  { name: 'Ashta Bypass stop', label: 'Passing SGU Corridor', passed: busPos >= 150 },
                  { name: 'SGU Campus', label: 'Estimated arrival 08:45 AM', passed: busPos >= 280 }
                ].map((stop, i) => (
                  <div key={i} className="relative flex flex-col justify-center">
                    <div
                      className="absolute -left-5 w-2 h-2 rounded-full"
                      style={{
                        background: stop.passed ? 'var(--primary)' : 'var(--muted)',
                        border: stop.passed ? 'none' : '1px solid var(--border)',
                        top: '4px'
                      }}
                    />
                    <span className={`font-semibold ${stop.passed ? 'text-white' : 'text-white/40'}`}>{stop.name}</span>
                    <span className="text-[10px] text-white/30 mt-0.5">{stop.label}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* ── Arrival Alert Popup Modal ── */}
        {showArrivalAlert && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div 
              className="glass-card max-w-sm w-full p-6 text-center space-y-4"
              style={{
                background: 'linear-gradient(145deg, #0B1830, #0F2351)',
                border: '1px solid rgba(16,185,129,0.3)',
                boxShadow: '0 24px 64px rgba(16,185,129,0.15)'
              }}
            >
              <div className="w-14 h-14 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto text-green-400 animate-glow">
                <Bell size={24} className="animate-bounce" />
              </div>
              
              <div className="space-y-1">
                <h3 className="font-bold text-base text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Destination Approaching
                </h3>
                <p className="text-xs text-white/60 leading-relaxed">
                  Bus is approaching SGU campus. <strong>5 minutes remaining</strong>. Please prepare to get down at SGU.
                </p>
              </div>

              <button
                onClick={handleEndJourney}
                className="w-full btn-primary py-3 rounded-xl justify-center font-bold text-xs"
              >
                End Journey &amp; Exit
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
