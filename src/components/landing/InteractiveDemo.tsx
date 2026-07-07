import React, { useState, useEffect } from 'react';
import { Mic, Sparkles, Train, Bus, Car, Plane, MapPin, CheckCircle, Navigation, Star, Bell, Shield } from 'lucide-react';

const DEMO_STEPS = [
  { label: 'Voice Input', desc: 'Ask assistant in natural speech', icon: <Mic size={14} /> },
  { label: 'AI Multi-Scan', desc: 'Call railways, bus, cab APIs', icon: <Sparkles size={14} /> },
  { label: 'Compare Options', desc: 'Weighted scoring recommendation', icon: <UsersIcon size={14} /> },
  { label: 'Seat Lock & Book', desc: 'Availability check & QR ticket', icon: <CheckCircle size={14} /> },
  { label: 'Live GPS Tracking', desc: 'ETA, speed, SOS controls', icon: <Navigation size={14} /> },
  { label: 'Arrive Safely', desc: 'Save rating & notify contacts', icon: <Star size={14} /> }
];

function UsersIcon({ size }: { size: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

export default function InteractiveDemo() {
  const [activeStep, setActiveStep] = useState(0);

  // Auto-cycle through steps
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep(prev => (prev + 1) % DEMO_STEPS.length);
    }, 6000); // 6s per step

    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      className="py-24 relative overflow-hidden" 
      style={{ 
        background: 'linear-gradient(180deg, #081328 0%, #060e1f 100%)',
        borderBottom: '1px solid rgba(37,99,235,0.1)' 
      }}
    >
      <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
        {/* Header */}
        <div className="mb-14 animate-slide-up">
          <span className="text-xs font-bold uppercase tracking-widest mb-3 block" style={{ color: 'var(--accent)' }}>PRODUCT IN ACTION</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Interactive AI Demo
          </h2>
          <p className="text-base text-white/60 max-w-xl mx-auto mt-3">
            Watch how YatraX orchestrates your commute automatically from voice command to final arrival.
          </p>
        </div>

        {/* Demo Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left items-stretch bg-[#0b1830]/40 rounded-3xl border border-white/5 shadow-2xl p-6 relative overflow-hidden">
          
          {/* Sidebar Step Indicators */}
          <div className="lg:col-span-1 flex flex-col gap-2 justify-center pr-4 border-r border-white/5">
            {DEMO_STEPS.map((step, idx) => {
              const isCurrent = activeStep === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`p-3.5 rounded-xl cursor-pointer transition-all duration-300 flex items-center gap-3.5 ${
                    isCurrent 
                      ? 'bg-blue-600/15 border border-blue-500/25 shadow-lg shadow-blue-500/5' 
                      : 'hover:bg-white/[0.02] border border-transparent'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                    isCurrent ? 'bg-cyan-500 text-black font-bold shadow-[0_0_10px_rgba(34,211,238,0.5)]' : 'bg-white/5 text-white/40'
                  }`}>
                    {step.icon}
                  </div>
                  <div>
                    <div className={`text-xs font-bold transition-colors ${isCurrent ? 'text-white' : 'text-white/60'}`}>{step.label}</div>
                    <div className="text-[10px] text-white/40 mt-0.5">{step.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Main Visual Display Area */}
          <div className="lg:col-span-2 rounded-2xl bg-black/50 border border-white/5 p-6 flex flex-col justify-between relative min-h-[380px]">
            
            {/* Visual Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                  {DEMO_STEPS[activeStep].label} Showcase
                </span>
              </div>
              <span className="text-[10px] text-white/30 font-mono">Stage {activeStep + 1} of 6</span>
            </div>

            {/* Stage Previews */}
            <div className="flex-1 flex flex-col justify-center">
              {activeStep === 0 && <VoiceDemoVisual />}
              {activeStep === 1 && <ScannerDemoVisual />}
              {activeStep === 2 && <ComparisonDemoVisual />}
              {activeStep === 3 && <SeatBookingDemoVisual />}
              {activeStep === 4 && <LiveTrackingDemoVisual />}
              {activeStep === 5 && <ReachSafelyDemoVisual />}
            </div>

            {/* Stage Footer bar */}
            <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center text-[10px] text-white/40 font-mono">
              <span>YATRAX ENGINE v1.2</span>
              <span>Simulation Mode Active</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

/* ─── STAGE VISUALS MOCK SUB-COMPONENTS ──────────────────────────────────── */

// 1. Voice demo
function VoiceDemoVisual() {
  const [typed, setTyped] = useState('');
  useEffect(() => {
    const text = '"Book the cheapest bus from SGU to Pune tomorrow morning."';
    let i = 0;
    setTyped('');
    const t = setInterval(() => {
      if (i < text.length) {
        setTyped(text.substring(0, i + 1));
        i++;
      } else {
        clearInterval(t);
      }
    }, 50);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="text-center space-y-5 py-4 max-w-sm mx-auto">
      <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center mx-auto animate-mic-pulse">
        <Mic className="text-cyan-400" size={24} />
      </div>
      <div className="text-base font-bold text-white font-mono min-h-[48px] px-4 py-2.5 rounded-xl bg-black/40 border border-white/5 relative">
        <span>{typed || 'Awaiting prompt...'}</span>
        <span className="inline-block w-1.5 h-3.5 bg-cyan-400 ml-0.5 animate-pulse" />
      </div>
      <div className="flex justify-center gap-0.5 h-6 items-end">
        {Array.from({ length: 12 }).map((_, i) => (
          <div 
            key={i} 
            className="w-1 bg-cyan-400 rounded-t animate-wave" 
            style={{ 
              height: `${4 + Math.random() * 16}px`, 
              animationDelay: `${i * 80}ms`,
              animationDuration: `${0.5 + Math.random() * 0.5}s`
            }} 
          />
        ))}
      </div>
    </div>
  );
}

// 2. Scanner demo
function ScannerDemoVisual() {
  const [ticks, setTicks] = useState([false, false, false, false]);
  useEffect(() => {
    const timers = [
      setTimeout(() => setTicks([true, false, false, false]), 600),
      setTimeout(() => setTicks([true, true, false, false]), 1200),
      setTimeout(() => setTicks([true, true, true, false]), 1800),
      setTimeout(() => setTicks([true, true, true, true]), 2400)
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const items = [
    { label: 'Querying MSRTC Government Bus API', type: 'bus' },
    { label: 'Fetching Shatabdi & Express train PNR arrays', type: 'train' },
    { label: 'Scanning local Metro operator grids', type: 'metro' },
    { label: 'Analyzing highway cab delay matrices', type: 'cab' }
  ];

  return (
    <div className="max-w-md mx-auto space-y-3 py-2 text-left">
      <div className="text-[10px] text-white/40 font-bold uppercase tracking-wider mb-2">Broadcasting Concurrent queries</div>
      {items.map((item, i) => (
        <div key={i} className="flex items-center justify-between bg-black/30 border border-white/5 p-2 rounded-xl text-xs">
          <div className="flex items-center gap-2 text-white/80">
            {item.type === 'bus' && <Bus size={12} className="text-blue-400" />}
            {item.type === 'train' && <Train size={12} className="text-purple-400" />}
            {item.type === 'metro' && <MapPin size={12} className="text-cyan-400" />}
            {item.type === 'cab' && <Car size={12} className="text-amber-400" />}
            <span>{item.label}</span>
          </div>
          <div>
            {ticks[i] ? (
              <span className="text-green-400 font-bold">✓ DONE</span>
            ) : (
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

// 3. Comparison demo
function ComparisonDemoVisual() {
  return (
    <div className="space-y-3 py-2 text-left max-w-md mx-auto">
      <div className="text-[10px] text-white/40 font-bold uppercase tracking-wider">AI Weighted Ranking Result</div>
      
      {/* Target card (Gov Bus: AI Recommend) */}
      <div className="rounded-2xl p-4 bg-cyan-500/10 border border-cyan-400/40 relative shadow-lg shadow-cyan-500/5 animate-pulse-soft" style={{ animationDuration: '3s' }}>
        <div className="flex justify-between items-start mb-2">
          <div>
            <div className="flex items-center gap-1.5">
              <Bus size={14} className="text-cyan-400" />
              <span className="text-sm font-black text-white">MSRTC Shivneri AC Bus</span>
              <span className="text-[8px] bg-cyan-400 text-black px-1.5 rounded font-black">AI PICK</span>
            </div>
            <div className="text-[9px] text-white/50 mt-0.5">Route 47B · Sangli to SGU</div>
          </div>
          <div className="text-right">
            <div className="text-sm font-black text-white">₹280</div>
            <div className="text-[8px] text-white/30">per seat</div>
          </div>
        </div>
        <p className="text-[10px] text-white/80 leading-normal border-t border-cyan-400/20 pt-2">
          <strong>AI Score: 94%</strong> · Weighted time efficiency (40%) and budget cost (25%). Recommending bus due to 18 available seats and 89% punctual record.
        </p>
      </div>

      {/* Alternative options (less prominent) */}
      <div className="flex gap-2">
        <div className="flex-1 bg-white/[0.02] border border-white/5 rounded-xl p-2.5 flex items-center justify-between text-[10px]">
          <div className="flex items-center gap-1 text-white/60">
            <Train size={10} className="text-purple-400" />
            <span>Shatabdi Express</span>
          </div>
          <span className="text-white/40">₹615</span>
        </div>
        <div className="flex-1 bg-white/[0.02] border border-white/5 rounded-xl p-2.5 flex items-center justify-between text-[10px]">
          <div className="flex items-center gap-1 text-white/60">
            <Car size={10} className="text-amber-400" />
            <span>Uber Intercity</span>
          </div>
          <span className="text-white/40">₹1,850</span>
        </div>
      </div>
    </div>
  );
}

// 4. Seat booking demo
function SeatBookingDemoVisual() {
  const [selected, setSelected] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setSelected(true), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center max-w-md mx-auto py-2">
      {/* Seat grid */}
      <div className="bg-black/30 border border-white/5 p-3 rounded-xl">
        <div className="text-[9px] text-white/40 font-bold uppercase tracking-wider mb-2 text-center">Select Window Seat</div>
        <div className="grid grid-cols-4 gap-1.5 max-w-[120px] mx-auto">
          {Array.from({ length: 12 }).map((_, i) => {
            const isTarget = i === 4;
            const isBooked = i === 1 || i === 7 || i === 10;
            
            let seatColor = 'bg-white/5 border-white/10';
            if (isBooked) seatColor = 'bg-red-500/10 border-red-500/5 opacity-40';
            else if (isTarget && selected) seatColor = 'bg-cyan-500/30 border-cyan-400 animate-seat-glow';
            else if (isTarget) seatColor = 'bg-white/10 border-white/20';
            
            return (
              <div key={i} className={`w-5 h-5 rounded border text-[8px] flex items-center justify-center text-white ${seatColor}`}>
                {isTarget && selected ? '💺' : ''}
              </div>
            );
          })}
        </div>
      </div>

      {/* QR Ticket */}
      <div className={`p-3 rounded-xl bg-black/40 border border-white/5 text-center flex flex-col items-center justify-center transition-all duration-500 ${
        selected ? 'opacity-100 scale-100' : 'opacity-20 scale-90'
      }`}>
        <div className="w-16 h-16 bg-white p-1 rounded-lg flex items-center justify-center">
          {/* Simple simulated QR blocks */}
          <div className="w-full h-full bg-slate-900 grid grid-cols-4 gap-0.5 p-0.5">
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={i} className={`rounded-sm ${i % 3 === 0 || i === 10 || i === 15 ? 'bg-white' : 'bg-transparent'}`} />
            ))}
          </div>
        </div>
        <span className="text-[9px] font-bold text-cyan-400 mt-2 block">TICKET CONFIRMED</span>
        <span className="text-[8px] text-white/40 block">Booking: BK-48271</span>
      </div>
    </div>
  );
}

// 5. Live tracking demo
function LiveTrackingDemoVisual() {
  const [prog, setProg] = useState(0);
  useEffect(() => {
    const t = setInterval(() => {
      setProg(p => (p >= 100 ? 0 : p + 5));
    }, 150);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="max-w-md mx-auto space-y-3 py-2 text-left">
      <div className="relative h-24 bg-slate-950/80 rounded-xl border border-white/5 overflow-hidden">
        <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
          <defs>
            <linearGradient id="mapGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <path d="M 5,30 C 35,30 30,10 60,10 C 80,10 75,25 95,25" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="3" strokeLinecap="round" />
          <path d="M 5,30 C 35,30 30,10 60,10 C 80,10 75,25 95,25" fill="none" stroke="url(#mapGrad)" strokeWidth="1.5" strokeLinecap="round" />
          
          <g 
            className="transition-transform duration-150"
            transform={`translate(${5 + prog * 0.9}, ${30 - (prog < 50 ? (prog * 0.4) : (20 - (prog - 50) * 0.3))})`}
          >
            <circle cx="5" cy="5" r="4.5" fill="#3b82f6" stroke="#22d3ee" strokeWidth="1" />
            <circle cx="5" cy="5" r="7" fill="none" stroke="#22d3ee" strokeWidth="0.8" className="animate-ping" />
          </g>
          <circle cx="5" cy="30" r="2.5" fill="#ef4444" />
          <circle cx="95" cy="25" r="2.5" fill="#22c55e" />
        </svg>
        <div className="absolute top-1 left-2 text-[8px] bg-black/60 px-1.5 py-0.5 rounded text-cyan-300 font-bold tracking-wider">LIVE GPS</div>
        <div className="absolute bottom-1 right-2 text-[8px] bg-black/60 px-1.5 py-0.5 rounded text-green-300 font-bold">ETA 12 Min</div>
      </div>
      
      {/* Alert bar */}
      <div className="bg-red-500/10 border border-red-500/20 p-2 rounded-lg flex items-center justify-between text-[9px] text-red-400">
        <div className="flex items-center gap-1.5">
          <Shield size={10} className="animate-pulse" />
          <span>Active SOS dispatch active. Police & Contacts alerted.</span>
        </div>
        <span className="font-bold">ACTIVE</span>
      </div>
    </div>
  );
}

// 6. Reach safely demo
function ReachSafelyDemoVisual() {
  const [rating, setRating] = useState(0);
  useEffect(() => {
    const t = setInterval(() => {
      setRating(r => (r >= 5 ? 5 : r + 1));
    }, 450);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="text-center space-y-4 py-4 max-w-sm mx-auto animate-fade-in">
      <div className="w-14 h-14 rounded-full bg-green-500/20 border-2 border-green-400 flex items-center justify-center mx-auto shadow-lg shadow-green-500/10">
        <span className="text-green-400 text-lg font-bold">✓</span>
      </div>
      <div>
        <h4 className="text-sm font-black text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Journey Complete!</h4>
        <p className="text-[10px] text-white/50 mt-0.5">MSRTC Bus reached SGU depot safely</p>
      </div>
      
      {/* Star rating */}
      <div className="flex justify-center gap-1 pt-1">
        {[1, 2, 3, 4, 5].map(star => (
          <Star 
            key={star} 
            size={14} 
            fill={star <= rating ? '#F59E0B' : 'none'} 
            stroke={star <= rating ? '#F59E0B' : 'rgba(255,255,255,0.2)'}
            className="transition-all duration-300"
          />
        ))}
      </div>
      <div className="text-[8px] text-white/30 uppercase font-mono tracking-widest">Rate YatraX Journey</div>
    </div>
  );
}
