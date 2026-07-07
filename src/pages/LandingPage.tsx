import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight, ArrowDown, Train, Bus, Car, MapPin, Mic,
  Shield, Leaf, CheckCircle, XCircle, Star, ChevronRight,
  Sparkles, Clock, Users, Zap, Navigation, Radio, Wifi,
  BarChart3, GitCompare, LayoutDashboard, Bell, Check, Plane,
} from 'lucide-react';
import Footer from '../components/layout/Footer';
import type { Page } from '../components/layout/Navbar';
import { processVoiceInput, getJourneyOptions, reserveSeat, getLiveTracking } from '../services/api';
import StorySection from '../components/landing/StorySection';
import InteractiveDemo from '../components/landing/InteractiveDemo';
import JourneyTimeline from '../components/landing/JourneyTimeline';

interface LandingPageProps { onNavigate: (page: Page) => void; }

/* ─── Animated Counter ─────────────────────────────────────────────────── */
function Counter({ to, prefix = '', suffix = '', dur = 1800 }: { to: number; prefix?: string; suffix?: string; dur?: number }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || started.current) return;
      started.current = true;
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - t0) / dur, 1);
        setVal(Math.round((1 - Math.pow(1 - p, 3)) * to));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to, dur]);
  return <span ref={ref}>{prefix}{val.toLocaleString()}{suffix}</span>;
}

/* ─── Live ETA Hero Card ────────────────────────────────────────────────── */
function LiveHeroCard({ onNavigate }: { onNavigate: (page: Page) => void }) {
  const [eta, setEta] = useState(13);
  const [seats, setSeats] = useState(19);
  const [showNotif, setShowNotif] = useState(false);
  const [progress, setProgress] = useState(38);
  const [busPos, setBusPos] = useState(0);

  useEffect(() => {
    // Countdown ETA
    const etaTimer = setInterval(() => {
      setEta(p => {
        const next = p <= 1 ? 13 : p - 1;
        if (next === 11) setSeats(s => Math.max(s - 1, 14));
        return next;
      });
    }, 4000);
    // Bus movement along route
    const moveTimer = setInterval(() => {
      setProgress(p => p >= 92 ? 15 : p + 0.5);
      setBusPos(p => p >= 100 ? 0 : p + 0.3);
    }, 80);
    // Notification pop-in
    const notifTimer = setTimeout(() => setShowNotif(true), 3500);
    return () => { clearInterval(etaTimer); clearInterval(moveTimer); clearTimeout(notifTimer); };
  }, []);

  return (
    <div
      className="relative rounded-3xl overflow-hidden shadow-2xl animate-slide-up delay-300"
      style={{
        background: 'linear-gradient(145deg, #0B1830 0%, #0F2351 100%)',
        border: '1px solid rgba(37,99,235,0.25)',
        boxShadow: '0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(37,99,235,0.15), inset 0 1px 0 rgba(255,255,255,0.05)',
      }}
    >
      {/* Card glow */}
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #2563EB, transparent)' }} />

      {/* Status bar */}
      <div className="flex items-center justify-between px-5 pt-4 pb-0">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-[11px] font-semibold text-green-400">LIVE TRACKING</span>
        </div>
        <span className="text-[11px] text-white/40">9:41 AM · Pune</span>
      </div>

      {/* AI Recommendation Pill */}
      <div className="px-5 pt-3">
        <div className="rounded-xl px-3 py-2 flex items-center gap-2 text-[10px] font-medium" style={{ background: 'rgba(34,211,238,0.1)', border: '1px solid rgba(34,211,238,0.2)', color: '#22D3EE' }}>
          <span>⭐</span>
          <span><strong>AI Recommendation:</strong> Kolhapur → SGU Bus • Best balance of time, cost &amp; seat availability</span>
        </div>
      </div>

      {/* Route header */}
      <div className="px-5 pt-4 pb-3 border-b border-white/5">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Bus size={16} className="text-blue-400" />
              <span className="text-white font-bold text-base" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Kolhapur → SGU
              </span>
              <span className="badge text-[9px] px-2 py-0.5 animate-pulse" style={{ background: 'rgba(34,211,238,0.18)', color: '#22D3EE' }}>
                LIVE
              </span>
            </div>
            <div className="text-white/40 text-xs">Maharashtra State Transport · Route 47B</div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-black text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>₹35</div>
            <div className="text-[10px] text-white/40">per seat</div>
          </div>
        </div>
      </div>

      {/* Live Map */}
      <div className="relative mx-4 mt-4 rounded-2xl overflow-hidden" style={{ height: '130px', background: '#060e1f' }}>
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 130" preserveAspectRatio="none">
          {/* Grid */}
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
            </pattern>
            <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          <rect width="400" height="130" fill="url(#grid)" />
          {/* Roads */}
          <path d="M 0,90 L 400,90" stroke="rgba(255,255,255,0.04)" strokeWidth="8" />
          <path d="M 200,0 L 200,130" stroke="rgba(255,255,255,0.03)" strokeWidth="6" />
          {/* Route path */}
          <path d="M 30,90 C 120,90 150,50 250,45 C 320,42 360,55 380,60" fill="none" stroke="rgba(37,99,235,0.25)" strokeWidth="4" strokeLinecap="round" />
          <path d="M 30,90 C 120,90 150,50 250,45 C 320,42 360,55 380,60" fill="none" stroke="url(#routeGrad)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="6 3" className="animate-flow" />
          {/* Passed portion (solid) */}
          <path d="M 30,90 C 80,90 120,72 160,62" fill="none" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
          {/* Stop markers */}
          <circle cx="30" cy="90" r="5" fill="#22D3EE" />
          <circle cx="30" cy="90" r="8" fill="none" stroke="#22D3EE" strokeWidth="1.5" opacity="0.4" />
          <circle cx="380" cy="60" r="5" fill="#EF4444" />
          <circle cx="380" cy="60" r="9" fill="none" stroke="#EF4444" strokeWidth="1.5" opacity="0.4" className="animate-pulse" />
          {/* Mid stops */}
          <circle cx="160" cy="62" r="3.5" fill="#8B5CF6" />
          <circle cx="280" cy="47" r="3.5" fill="#8B5CF6" />
          {/* Animated bus */}
          <g transform={`translate(${155 + busPos * 0.6}, ${62 - busPos * 0.1})`}>
            <rect x="-10" y="-7" width="20" height="14" rx="3" fill="#2563EB" />
            <rect x="-7" y="-5" width="6" height="6" rx="1" fill="rgba(255,255,255,0.6)" />
            <rect x="1" y="-5" width="6" height="6" rx="1" fill="rgba(255,255,255,0.6)" />
            <circle cx="-6" cy="7" r="2.5" fill="#1e3a8a" />
            <circle cx="6" cy="7" r="2.5" fill="#1e3a8a" />
            {/* Glow */}
            <circle cx="0" cy="0" r="12" fill="#2563EB" opacity="0.2" />
          </g>
        </svg>
        {/* Labels */}
        <div className="absolute top-2 left-3 text-[9px] font-bold text-cyan-400 bg-black/60 px-2 py-0.5 rounded">Kolhapur</div>
        <div className="absolute top-2 right-3 text-[9px] font-bold text-red-400 bg-black/60 px-2 py-0.5 rounded">SGU ●</div>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] text-white/30 bg-black/40 px-2 py-0.5 rounded">30 km corridor</div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 px-4 pt-4">
        {[
          {
            label: 'ETA',
            value: (
              <span key={eta} className="animate-fade-in" style={{ color: '#22D3EE' }}>
                {eta} <span className="text-sm text-white/50">min</span>
              </span>
            ),
            sub: 'Live estimate',
            icon: <Clock size={12} />,
            color: '#22D3EE',
          },
          {
            label: 'Seats',
            value: (
              <span key={seats} className="animate-fade-in" style={{ color: '#10B981' }}>
                {seats} <span className="text-sm text-white/50">left</span>
              </span>
            ),
            sub: 'Filling fast',
            icon: <Users size={12} />,
            color: '#10B981',
          },
          {
            label: 'Speed',
            value: <span style={{ color: '#F59E0B' }}>42 <span className="text-sm text-white/50">km/h</span></span>,
            sub: 'On schedule',
            icon: <Navigation size={12} />,
            color: '#F59E0B',
          },
        ].map((s, i) => (
          <div key={i} className="rounded-2xl p-3 text-center" style={{ background: `${s.color}0d`, border: `1px solid ${s.color}20` }}>
            <div className="flex justify-center mb-1" style={{ color: s.color }}>{s.icon}</div>
            <div className="text-lg font-black leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{s.value}</div>
            <div className="text-[9px] text-white/40 mt-0.5">{s.sub}</div>
            <div className="text-[8px] text-white/25 mt-0.5 uppercase tracking-wide font-bold">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="px-4 pt-4">
        <div className="flex justify-between text-[10px] text-white/30 mb-1.5">
          <span>Journey progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <div
            className="h-full rounded-full"
            style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #2563EB, #22D3EE)', transition: 'width 0.3s linear' }}
          />
        </div>
      </div>

      {/* CTA */}
      <div className="px-4 pt-4 pb-4">
        <button
          onClick={() => onNavigate('tracking')}
          className="w-full py-3 rounded-2xl text-sm font-bold text-white flex items-center justify-center gap-2 transition-all hover:opacity-90 active:scale-[0.98]"
          style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)', boxShadow: '0 8px 24px rgba(37,99,235,0.35)' }}
        >
          <Radio size={16} className="animate-pulse" />
          Track Live Journey
          <ArrowRight size={14} />
        </button>
      </div>

      {/* Sliding notification */}
      {showNotif && (
        <div
          className="absolute top-4 left-0 right-0 mx-4 px-4 py-2.5 rounded-xl flex items-center gap-3 animate-slide-right"
          style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', backdropFilter: 'blur(8px)' }}
        >
          <Bell size={14} className="text-green-400 shrink-0" />
          <div>
            <div className="text-[11px] font-bold text-green-400">Your bus is approaching SGU stop</div>
            <div className="text-[10px] text-white/40">Platform 3 · Estimated {eta} min</div>
          </div>
          <button onClick={() => setShowNotif(false)} className="ml-auto text-white/30 text-xs hover:text-white/60">✕</button>
        </div>
      )}
    </div>
  );
}

/* ─── HOW IT WORKS STEP ─────────────────────────────────────────────────── */
const HOW_STEPS = [
  { icon: MapPin, label: 'Search Journey', desc: 'Enter origin, destination, date and preferences — voice input supported.', color: '#2563EB' },
  { icon: Sparkles, label: 'AI Finds Every Route', desc: 'Our engine scans 50+ operators, live seats, safety ratings and prices in milliseconds.', color: '#8B5CF6' },
  { icon: GitCompare, label: 'Compare Everything', desc: 'Side-by-side view across 12 parameters — price, comfort, eco, safety and more.', color: '#22D3EE' },
  { icon: Navigation, label: 'Track Live', desc: 'Animated GPS tracking, live ETA, delay alerts, crowd forecasts — all real-time.', color: '#10B981' },
  { icon: Check, label: 'Reserve Your Seat', desc: 'One-tap reservation with instant PNR confirmation and calendar sync.', color: '#F59E0B' },
];

/* ─── COMPARISON TABLE ──────────────────────────────────────────────────── */
const COMPARE_ROWS = [
  { label: 'AI Journey Planning', yatrax: true },
  { label: 'Live GPS Tracking', yatrax: true },
  { label: 'Seat Prediction (94% accuracy)', yatrax: true },
  { label: 'Voice Assistant (EN/HI/MR)', yatrax: true },
  { label: 'Multi-operator Comparison', yatrax: true },
  { label: "Women's Safety Score", yatrax: true },
  { label: 'Carbon Footprint Tracker', yatrax: true },
  { label: 'Smart Daily Commute Memory', yatrax: true },
];

/* ─── PRODUCT SCREENS MOCK ──────────────────────────────────────────────── */
function DashboardMock() {
  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: '#060e1f', border: '1px solid rgba(37,99,235,0.15)' }}>
      <div className="px-4 pt-4 pb-2 border-b border-white/5">
        <div className="flex items-center justify-between">
          <span className="text-white font-bold text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Dashboard</span>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-[10px] text-green-400">Live</span>
          </div>
        </div>
      </div>
      <div className="p-4 grid grid-cols-2 gap-2 mb-2">
        {[{ l: 'Upcoming', v: '3 trips', c: '#2563EB' }, { l: 'Savings', v: '₹4,600', c: '#10B981' }, { l: 'CO₂ Saved', v: '68 kg', c: '#22D3EE' }, { l: 'Points', v: '3,840', c: '#F59E0B' }].map((s, i) => (
          <div key={i} className="rounded-xl p-3" style={{ background: `${s.c}10`, border: `1px solid ${s.c}20` }}>
            <div className="text-[9px] text-white/40 mb-1">{s.l}</div>
            <div className="text-sm font-bold" style={{ color: s.c, fontFamily: "'Space Grotesk', sans-serif" }}>{s.v}</div>
          </div>
        ))}
      </div>
      <div className="px-4 pb-4">
        <div className="rounded-xl p-3" style={{ background: 'rgba(37,99,235,0.08)', border: '1px solid rgba(37,99,235,0.15)' }}>
          <div className="text-[9px] text-blue-400 mb-2 font-bold">NEXT JOURNEY</div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-white text-xs font-semibold">Pune → Mumbai</div>
              <div className="text-white/40 text-[10px]">Tomorrow · 06:00 AM · Shatabdi</div>
            </div>
            <div className="text-[10px] font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded-lg">Confirmed ✓</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CompareMock() {
  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: '#060e1f', border: '1px solid rgba(37,99,235,0.15)' }}>
      <div className="px-4 py-3 border-b border-white/5">
        <div className="text-white font-bold text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Pune → Mumbai · 3 options</div>
      </div>
      <div className="p-3 space-y-2">
        {[
          { name: 'Shatabdi Express', price: '₹615', time: '3h 15m', score: 96, color: '#2563EB', tag: 'AI Pick', icon: <Train size={12} /> },
          { name: 'MSRTC Shivneri', price: '₹280', time: '4h 00m', score: 88, color: '#8B5CF6', tag: 'Cheapest', icon: <Bus size={12} /> },
          { name: 'Ola Intercity', price: '₹1,850', time: '3h 00m', score: 82, color: '#F59E0B', tag: 'Fastest', icon: <Car size={12} /> },
        ].map((opt, i) => (
          <div key={i} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: i === 0 ? `${opt.color}12` : 'rgba(255,255,255,0.03)', border: `1px solid ${i === 0 ? opt.color + '30' : 'transparent'}` }}>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${opt.color}20`, color: opt.color }}>{opt.icon}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-white text-[11px] font-semibold truncate">{opt.name}</span>
                <span className="text-[8px] px-1.5 py-0.5 rounded font-bold shrink-0" style={{ background: `${opt.color}20`, color: opt.color }}>{opt.tag}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <div className="h-full rounded-full" style={{ width: `${opt.score}%`, background: opt.color }} />
                </div>
                <span className="text-[9px] font-bold shrink-0" style={{ color: opt.color }}>{opt.score}</span>
              </div>
            </div>
            <div className="text-white font-bold text-sm shrink-0" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{opt.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AIAssistantMock() {
  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: '#060e1f', border: '1px solid rgba(37,99,235,0.15)' }}>
      <div className="px-4 py-3 border-b border-white/5 flex items-center gap-2">
        <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #2563EB, #8B5CF6)' }}>
          <Mic size={13} className="text-white" />
        </div>
        <span className="text-white font-bold text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>YatraX AI</span>
        <div className="ml-auto flex gap-0.5">
          {[0, 1, 2, 3].map(i => (
            <div key={i} className="w-0.5 rounded-full animate-wave" style={{ height: `${8 + i * 4}px`, background: '#2563EB', animationDelay: `${i * 150}ms` }} />
          ))}
        </div>
      </div>
      <div className="p-4 space-y-3">
        <div className="flex justify-end">
          <div className="px-3 py-2 rounded-2xl text-[11px] text-white" style={{ background: '#2563EB', borderRadius: '14px 14px 3px 14px', maxWidth: '85%' }}>
            "Find the cheapest bus to Mumbai tomorrow"
          </div>
        </div>
        <div className="flex gap-2">
          <div className="w-6 h-6 rounded-full shrink-0 flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #2563EB, #8B5CF6)' }}>
            <Sparkles size={10} className="text-white" />
          </div>
          <div className="px-3 py-2 rounded-2xl text-[11px] text-white/80 leading-relaxed" style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '3px 14px 14px 14px', maxWidth: '90%' }}>
            <span className="text-blue-400 font-bold block mb-1">Best option found →</span>
            MSRTC Shivneri at ₹280 · 18 seats available · On time 89%
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── DAILY COMMUTE ──────────────────────────────────────────────────────── */
function DailyCommuteMock() {
  const [busEta, setBusEta] = useState(12);
  useEffect(() => {
    const t = setInterval(() => setBusEta(p => p <= 1 ? 14 : p - 1), 3500);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: '#060e1f', border: '1px solid rgba(37,99,235,0.15)' }}>
      <div className="px-4 py-3 border-b border-white/5">
        <div className="text-white font-bold text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Daily Commute</div>
      </div>
      <div className="p-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'rgba(16,185,129,0.15)' }}>
            <span className="text-base">🏠</span>
          </div>
          <div className="flex-1">
            <div className="text-white text-xs font-semibold">Sangli</div>
            <div className="text-[10px] text-white/40">Home</div>
          </div>
          <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, #2563EB, #22D3EE)' }} />
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'rgba(37,99,235,0.15)' }}>
            <span className="text-base">🏫</span>
          </div>
          <div>
            <div className="text-white text-xs font-semibold">SGU</div>
            <div className="text-[10px] text-white/40">College · 30 KM</div>
          </div>
        </div>
        <div className="rounded-xl p-3" style={{ background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)' }}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Bus size={14} className="text-blue-400" />
              <span className="text-white text-xs font-semibold">Kolhapur → Pune</span>
            </div>
            <span className="badge text-[9px] animate-pulse" style={{ background: 'rgba(34,211,238,0.15)', color: '#22D3EE' }}>LIVE</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <div key={busEta} className="text-lg font-black animate-fade-in" style={{ color: '#22D3EE', fontFamily: "'Space Grotesk', sans-serif" }}>{busEta}</div>
              <div className="text-[9px] text-white/40">min</div>
            </div>
            <div>
              <div className="text-lg font-black" style={{ color: '#10B981', fontFamily: "'Space Grotesk', sans-serif" }}>18</div>
              <div className="text-[9px] text-white/40">seats</div>
            </div>
            <div>
              <div className="text-lg font-black" style={{ color: '#F59E0B', fontFamily: "'Space Grotesk', sans-serif" }}>₹35</div>
              <div className="text-[9px] text-white/40">fare</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── TESTIMONIALS ─────────────────────────────────────────────────────── */
const TESTIMONIALS = [
  { name: 'Priya Sharma', role: 'Software Engineer, Pune', text: "YatraX completely changed how I commute. The AI picks the perfect train every day. I saved ₹8,000 last month!", avatar: 'PS', color: '#2563EB' },
  { name: 'Rajesh Mehta', role: 'Business Traveler, Mumbai', text: "The comparison feature is incredible. Safety scores, crowd levels, delay predictions — all in one place. Absolutely brilliant.", avatar: 'RM', color: '#8B5CF6' },
  { name: 'Anjali Desai', role: 'Student, Nashik', text: "As a female solo traveler, the women's safety ratings and SOS tracking give me real peace of mind. YatraX is essential.", avatar: 'AD', color: '#22D3EE' },
];

const FAQ = [
  { q: 'Is YatraX free to use?', a: 'Yes! YatraX is free for journey planning, comparison, and tracking. Premium features for businesses and frequent travelers are available at ₹99/month.' },
  { q: 'Which operators does YatraX cover?', a: 'We currently cover Indian Railways, all state MSRTC/KSRTC/GSRTC buses, major private operators, Ola, Uber, and local metro systems across 50+ cities.' },
  { q: 'How accurate is the seat prediction?', a: 'Our AI seat prediction model achieves 94% accuracy by analyzing booking patterns, historical data, and real-time availability from operator APIs.' },
  { q: 'Which languages are supported?', a: 'YatraX AI Assistant supports English, Hindi (हिंदी), and Marathi (मराठी) natively. More regional languages are coming soon.' },
];

/* ─── RIPPLE BUTTON ──────────────────────────────────────────────────────── */
function RippleButton({ onClick, children, className, style }: { onClick: () => void; children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);
  
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    
    setRipples(prev => [...prev, { x, y, id }]);
    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== id));
    }, 600);
    
    if (onClick) onClick();
  };

  return (
    <button onClick={handleClick} className={className} style={style}>
      {children}
      {ripples.map(r => (
        <span 
          key={r.id} 
          className="ripple" 
          style={{ top: r.y, left: r.x, width: '10px', height: '10px' }} 
        />
      ))}
    </button>
  );
}

/* ─── PARALLAX BACKGROUND OVERLAY ────────────────────────────────────────── */
function ParallaxBackground({ mousePos }: { mousePos: { x: number; y: number } }) {
  // Twinkling stars
  const stars = useRef(
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      top: `${Math.random() * 40}%`,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 2 + 1,
      dur: `${2 + Math.random() * 3}s`,
      delay: `${Math.random() * 3}s`,
    }))
  ).current;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Parallax Stars */}
      <div 
        className="absolute inset-0 transition-transform duration-300 ease-out opacity-40"
        style={{ transform: `translate(${mousePos.x * 12}px, ${mousePos.y * 12}px)` }}
      >
        {stars.map(star => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white animate-twinkle"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
              '--twinkle-dur': star.dur,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Moon Glow */}
      <div
        className="absolute top-20 right-[15%] w-16 h-16 opacity-30 transition-transform duration-500 ease-out"
        style={{ transform: `translate(${mousePos.x * -8}px, ${mousePos.y * -8}px)` }}
      >
        <div className="absolute inset-0 bg-yellow-200/40 rounded-full blur-xl animate-pulse" style={{ animationDuration: '6s' }} />
        <svg viewBox="0 0 24 24" className="w-full h-full text-yellow-100 fill-current opacity-80">
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      </div>

      {/* Drifting Clouds */}
      <div
        className="absolute inset-0 transition-transform duration-700 ease-out"
        style={{ transform: `translate(${mousePos.x * -15}px, ${mousePos.y * -15}px)` }}
      >
        {/* Cloud 1 */}
        <div className="absolute top-[10%] left-[-150px] w-[180px] h-[50px] opacity-10 bg-white/40 rounded-full blur-md"
          style={{ animation: 'cloud-drift-r 70s linear infinite' }} />
        {/* Cloud 2 */}
        <div className="absolute top-[25%] left-[-200px] w-[240px] h-[60px] opacity-8 bg-white/30 rounded-full blur-lg"
          style={{ animation: 'cloud-drift-r 110s linear infinite', animationDelay: '-30s' }} />
        {/* Cloud 3 */}
        <div className="absolute top-[18%] left-[-120px] w-[150px] h-[40px] opacity-5 bg-white/20 rounded-full blur-md"
          style={{ animation: 'cloud-drift-r 90s linear infinite', animationDelay: '-15s' }} />
      </div>

      {/* Travelling Transport Silhouettes in Hero (high-tech glowing style, very low opacity) */}
      <div className="absolute inset-x-0 bottom-[10%] h-[120px] opacity-15 overflow-hidden">
        {/* Airplane */}
        <div 
          className="absolute"
          style={{ 
            animation: 'fly-across 35s linear infinite',
            animationDelay: '5s',
            top: '0px'
          }}
        >
          <svg className="w-8 h-8 text-cyan-400/80 transform -rotate-12 fill-current" viewBox="0 0 24 24">
            <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L14 19v-5.5l7 2.5z" />
          </svg>
        </div>

        {/* Train silhouette along bottom */}
        <div 
          className="absolute bottom-2 h-1 bg-gradient-to-r from-blue-500/20 via-cyan-500/20 to-blue-500/20 w-full"
          style={{ borderTop: '0.5px dashed rgba(34, 211, 238, 0.1)' }}
        >
          <div 
            className="absolute -top-3 flex gap-0.5"
            style={{ animation: 'train-run 25s linear infinite', animationDelay: '0s' }}
          >
            <div className="w-8 h-2.5 bg-cyan-500/40 rounded-sm" />
            <div className="w-6 h-2 bg-cyan-500/30 rounded-sm" />
            <div className="w-6 h-2 bg-cyan-500/30 rounded-sm" />
            <div className="w-6 h-2 bg-cyan-500/30 rounded-sm" />
          </div>
        </div>

        {/* Street Layer for Bus and Cars */}
        <div className="absolute bottom-6 h-0.5 bg-white/5 w-full">
          {/* Bus */}
          <div 
            className="absolute -top-4 w-9 h-3.5 bg-blue-500/30 rounded-md border border-blue-500/10 flex items-center justify-between px-1"
            style={{ animation: 'bus-run-slow 30s linear infinite', animationDelay: '2s' }}
          >
            <div className="w-1 h-1 bg-cyan-300/40 rounded-full" />
            <div className="w-1.5 h-1 bg-cyan-300/40 rounded-sm" />
            <div className="w-1 h-1 bg-cyan-300/40 rounded-full" />
          </div>

          {/* Car */}
          <div 
            className="absolute -top-2 w-5 h-2 bg-cyan-500/30 rounded-sm"
            style={{ animation: 'car-run-fast 18s linear infinite', animationDelay: '8s' }}
          />

          {/* Auto rickshaw (moves occasionally, long delay, slow animation) */}
          <div
            className="absolute -top-3 w-4 h-3 bg-yellow-500/20 rounded-sm border border-yellow-500/10"
            style={{ animation: 'auto-rickshaw-run 50s linear infinite', animationDelay: '12s' }}
          />
        </div>
      </div>
    </div>
  );
}

/* ─── GLASS VOICE ASSISTANT THINKING COMPONENT ───────────────────────────── */
function GlassVoiceAssistant() {
  const states = [
    { icon: '🎤', text: 'Where would you like to travel today?' },
    { icon: '🎙️', text: 'Listening...' },
    { icon: '🧠', text: 'Understanding destination...' },
    { icon: '🚆', text: 'Checking trains...' },
    { icon: '🚌', text: 'Checking buses...' },
    { icon: '🚖', text: 'Checking taxis...' },
    { icon: '✈️', text: 'Checking flights...' },
    { icon: '✅', text: 'Best journey found.' },
  ];

  const [idx, setIdx] = useState(0);
  const [fade, setFade] = useState<'in' | 'out'>('in');
  const [typedText, setTypedText] = useState('');

  // Auto transition states
  useEffect(() => {
    // Start transitions after 2.5 seconds initially
    const interval = setInterval(() => {
      setFade('out');
      setTimeout(() => {
        setIdx(p => (p + 1) % states.length);
        setFade('in');
      }, 400); // match fade out duration
    }, 4000); // cycle state every 4s

    return () => clearInterval(interval);
  }, []);

  // Handle typing effect for the active state
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = states[idx].text;
    setTypedText('');
    
    let currentIdx = 0;
    const type = () => {
      if (currentIdx < fullText.length) {
        setTypedText(fullText.substring(0, currentIdx + 1));
        currentIdx++;
        timer = setTimeout(type, 35 + Math.random() * 25); // natural typing variance
      }
    };
    
    // Slight delay before typing starts after fade-in
    timer = setTimeout(type, 100);
    return () => clearTimeout(timer);
  }, [idx]);

  return (
    <div 
      className={`mb-3 w-full max-w-md mx-auto rounded-2xl glass-premium px-5 py-3 flex items-center justify-between gap-4 border border-cyan-400/20 shadow-[0_0_20px_rgba(34,211,238,0.08)] animate-slide-up transition-opacity duration-300 ${
        fade === 'in' ? 'opacity-100' : 'opacity-40'
      }`}
      style={{ animationDelay: '800ms', minHeight: '52px' }}
    >
      <div className="flex items-center gap-3 min-w-0">
        <span className="text-lg shrink-0 select-none animate-bounce-subtle">{states[idx].icon}</span>
        <div className="text-left font-medium text-xs sm:text-sm text-white/90 min-w-0 truncate">
          <span>{typedText}</span>
          <span className="inline-block w-1.5 h-3.5 bg-cyan-400 ml-0.5 animate-pulse" />
        </div>
      </div>
      
      {/* Waveform Micro-animation */}
      <div className="flex items-end gap-0.5 shrink-0 h-4">
        {[0, 1, 2, 3, 4].map(i => {
          const isListening = idx === 1 || idx === 2;
          const isChecking = idx >= 3 && idx <= 6;
          const isDone = idx === 7;
          
          let height = '4px';
          let animClass = '';
          
          if (isListening) {
            animClass = 'animate-wave';
            height = `${6 + i * 2}px`;
          } else if (isChecking) {
            animClass = 'animate-pulse';
            height = '8px';
          } else if (isDone) {
            height = '4px';
          }
          
          return (
            <div 
              key={i} 
              className={`w-0.5 bg-cyan-400 rounded-full transition-all duration-300 ${animClass}`}
              style={{ 
                height,
                animationDelay: `${i * 120}ms`,
                opacity: isDone ? 0.3 : 1
              }} 
            />
          );
        })}
      </div>
    </div>
  );
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      setMousePos({
        x: (e.clientX - innerWidth / 2) / innerWidth,
        y: (e.clientY - innerHeight / 2) / innerHeight,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const phrases = ['Every Journey.', 'Across India.', 'With AI.', 'Smarter.', 'Faster.'];
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [fadeState, setFadeState] = useState<'in' | 'out'>('in');
  useEffect(() => {
    const timer = setInterval(() => {
      setFadeState('out');
      setTimeout(() => {
        setPhraseIdx(prev => (prev + 1) % phrases.length);
        setFadeState('in');
      }, 500);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const voiceHints = [
    'Book the cheapest bus from SGU to Pune tomorrow.',
    'Find trains to Mumbai tomorrow.',
    'Compare buses to Kolhapur.',
    'Track my bus.',
    'Reserve two seats for Pune.',
    'Find the safest route.',
  ];
  const [hintIdx, setHintIdx] = useState(0);
  const [hintFade, setHintFade] = useState<'in' | 'out'>('in');
  useEffect(() => {
    const timer = setInterval(() => {
      setHintFade('out');
      setTimeout(() => {
        setHintIdx(prev => (prev + 1) % voiceHints.length);
        setHintFade('in');
      }, 500);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(p => (p + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ color: 'var(--foreground)', background: 'var(--background)' }}>

      {/* ══ HERO ══════════════════════════════════════════════════════════ */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden" style={{ paddingTop: '50px' }}>

        {/* ── Background Video ── */}
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-95 dark:opacity-90"
            style={{ filter: 'none' }}
            src="/background.mp4"
          />
          {/* Dark Overlay gradient for contrast - highly transparent, fading to background at the bottom */}
          <div className="absolute inset-0 bg-[#060e1f]/10 bg-gradient-to-b from-black/20 via-transparent to-[#060e1f]" />
          
          {/* Subtle gradient blobs */}
          <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full blur-[120px] opacity-25"
            style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.4) 0%, transparent 70%)' }} />
          <div className="absolute bottom-[-5%] right-[-5%] w-[400px] h-[400px] rounded-full blur-[100px] opacity-15"
            style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.4) 0%, transparent 70%)' }} />

          {/* Interactive Parallax Background Overlay */}
          <ParallaxBackground mousePos={mousePos} />
        </div>

        {/* ── Content ── */}
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 w-full py-8 sm:py-12 z-10 flex flex-col items-center text-center">
          <div className="w-full flex flex-col items-center">
            {/* Pill */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold mb-3 animate-float-slow badge-shimmer"
              style={{
                background: 'rgba(37,99,235,0.08)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(34,211,238,0.3)',
                color: 'var(--accent)',
                boxShadow: '0 0 15px rgba(34,211,238,0.15)',
              }}
            >
              <Sparkles size={12} className="text-cyan-400 animate-pulse" />
              <span>Voice-First AI Mobility Assistant</span>
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            </div>

            {/* Premium Glassmorphic Voice Assistant Component */}
            <GlassVoiceAssistant />

            {/* Headline */}
            <div className="mb-2 animate-slide-up">
              <p className="text-base font-semibold mb-2" style={{ color: 'var(--foreground-muted)' }}>
                AI That Finds, Tracks &amp; Reserves
              </p>
              <h1
                className="text-5xl sm:text-6xl font-black leading-[1.05] tracking-tight mb-3"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--foreground)' }}
              >
                Find. Track. Reserve.
                <br />
                <span
                  className={`inline-block transition-all duration-500 transform ${
                    fadeState === 'in' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                  }`}
                  style={{
                    background: 'linear-gradient(135deg, #60A5FA 0%, #22D3EE 50%, #A78BFA 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {phrases[phraseIdx]}
                </span>
              </h1>
              <p className="text-lg font-semibold" style={{ color: 'var(--foreground-muted)', opacity: 0.7 }}>
                Plan Less. Travel More.
              </p>
            </div>

            <p className="text-base leading-relaxed mb-4 max-w-lg animate-slide-up delay-100 mx-auto" style={{ color: 'var(--foreground-muted)' }}>
              Discover, compare, and track every bus, train, metro, and cab — all in one AI-powered platform built for modern India.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mb-3 animate-slide-up delay-200 justify-center">
              <RippleButton 
                onClick={() => onNavigate('search')} 
                className="btn-premium-cta"
              >
                <Zap size={18} className="text-cyan-300 animate-pulse" />
                Ask YatraX AI →
              </RippleButton>
            </div>

            {/* Voice Hint */}
            <div className="mb-4 text-xs sm:text-sm text-white/50 flex flex-col sm:flex-row items-center justify-center gap-1.5 animate-slide-up delay-300">
              <span className="flex items-center gap-1"><Mic size={14} className="text-cyan-400" /> Try saying:</span>
              <span
                className={`text-cyan-300 font-medium italic transition-opacity duration-500 ${
                  hintFade === 'in' ? 'opacity-100' : 'opacity-0'
                }`}
              >
                "{voiceHints[hintIdx]}"
              </span>
            </div>

            {/* Live Stats */}
            <div
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-12 animate-slide-up delay-300 w-full max-w-3xl"
              style={{ borderTop: '1px solid var(--border)', paddingTop: '16px' }}
            >
              {[
                { val: 8200, suf: '+', label: 'Journeys\nPlanned', live: false },
                { val: 98, suf: '%', label: 'Seat Prediction\nAccuracy', live: false },
                { val: 45, suf: '+', label: 'Transport\nOperators', live: false },
                { val: 0, suf: '', label: 'Live\nTracking', live: true },
              ].map((s, i) => (
                <div key={i} className="text-center">
                  <div
                    className="text-xl sm:text-2xl font-black mb-1"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--foreground)' }}
                  >
                    {s.live
                      ? <span className="flex items-center justify-center gap-1.5"><span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /><span className="text-green-400">Live</span></span>
                      : <Counter to={s.val} suffix={s.suf} />
                    }
                  </div>
                  <div className="text-[10px] leading-tight" style={{ color: 'var(--foreground-muted)', whiteSpace: 'pre-line' }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce-subtle">
          <span className="text-xs font-medium" style={{ color: 'var(--foreground-muted)' }}>Explore Platform</span>
          <ArrowDown size={18} style={{ color: 'var(--foreground-muted)' }} />
        </div>
      </section>
      {/* ══ PROBLEM STORY SECTION ════════════════════════════════════════ */}
      <div id="how-it-works">
        <StorySection />

        {/* ══ AI INTERACTIVE DEMO ══════════════════════════════════════════ */}
        <InteractiveDemo />

        {/* ══ HOW IT WORKS TIMELINE ════════════════════════════════════════ */}
        <JourneyTimeline />
      </div>

      {/* ══ PRODUCT SHOWCASE ════════════════════════════════════════════════ */}
      <section id="features" className="py-24" style={{ background: 'var(--background)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest mb-3 block" style={{ color: 'var(--accent)' }}>Product</span>
            <h2 className="text-4xl sm:text-5xl font-black" style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--foreground)' }}>
              See it in action
            </h2>
          </div>
          <div className="space-y-20">
            {[
              {
                badge: '01 Dashboard', title: 'Your travel command center', desc: 'See upcoming journeys, live alerts, AI recommendations, analytics, and savings — all in one beautiful dashboard.',
                mock: <DashboardMock />, page: 'dashboard' as Page, color: '#2563EB',
              },
              {
                badge: '02 Journey Comparison', title: 'Compare every option, side by side', desc: 'Our signature feature. Compare trains, buses, and cabs across 12 parameters — price, safety, eco, crowd, and more.',
                mock: <CompareMock />, page: 'compare' as Page, color: '#8B5CF6',
              },
              {
                badge: '03 AI Voice Assistant', title: 'Ask anything, in any language', desc: 'Speak in English, Hindi, or Marathi. Get instant route recommendations, safety scores, and booking help through natural conversation.',
                mock: <AIAssistantMock />, page: 'assistant' as Page, color: '#10B981',
              },
            ].map((item, i) => (
              <div key={i} className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}>
                <div className={i % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <span className="text-xs font-bold uppercase tracking-widest mb-4 block" style={{ color: item.color }}>{item.badge}</span>
                  <h3 className="text-3xl font-black mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--foreground)' }}>
                    {item.title}
                  </h3>
                  <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--foreground-muted)' }}>{item.desc}</p>
                  <button onClick={() => onNavigate(item.page)} className="btn-primary" style={{ background: `linear-gradient(135deg, ${item.color}, ${item.color}cc)` }}>
                    Explore <ArrowRight size={16} />
                  </button>
                </div>
                <div className={`relative ${i % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                  <div className="absolute inset-0 rounded-3xl blur-3xl opacity-25" style={{ background: `radial-gradient(circle, ${item.color}, transparent)` }} />
                  <div className="relative" style={{ padding: '2px', borderRadius: '20px', background: `linear-gradient(135deg, ${item.color}40, transparent)` }}>
                    {item.mock}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ DAILY COMMUTE ════════════════════════════════════════════════════ */}
      <section id="safety" className="py-24" style={{ background: 'var(--background-2)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest mb-4 block" style={{ color: '#22D3EE' }}>
                ✦ Signature Feature
              </span>
              <h2 className="text-4xl font-black mb-5" style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--foreground)' }}>
                Your AI-powered
                <br />
                <span style={{ background: 'linear-gradient(135deg,#22D3EE,#2563EB)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  Daily Commute
                </span>
              </h2>
              <p className="text-base leading-relaxed mb-8" style={{ color: 'var(--foreground-muted)' }}>
                YatraX learns your commute pattern and automatically tracks your bus or train each morning. You open the app and instantly see — live ETA, available seats, and live location — no searching needed.
              </p>
              <div className="space-y-4 mb-8">
                {['Remembers your home-to-college/office route', 'Automatically tracks your usual bus every morning', 'Notifies you 5 minutes before departure', 'Finds alternatives if your usual bus is full'].map((f, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle size={17} style={{ color: '#22D3EE', flexShrink: 0 }} />
                    <span className="text-sm" style={{ color: 'var(--foreground)' }}>{f}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => onNavigate('tracking')} className="btn-primary" style={{ background: 'linear-gradient(135deg, #22D3EE, #2563EB)', color: '#060e1f' }}>
                See Live Demo <ArrowRight size={16} />
              </button>
            </div>
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl blur-3xl opacity-20" style={{ background: 'radial-gradient(circle, #22D3EE, transparent)' }} />
              <div className="relative" style={{ padding: '2px', borderRadius: '20px', background: 'linear-gradient(135deg, rgba(34,211,238,0.4), transparent)' }}>
                <DailyCommuteMock />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ WHY YATRAX ═══════════════════════════════════════════════════════ */}
      <section className="py-24" style={{ background: 'var(--background)' }}>
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest mb-3 block" style={{ color: 'var(--primary)' }}>Why YatraX</span>
            <h2 className="text-4xl sm:text-5xl font-black" style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--foreground)' }}>
              The smarter alternative
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Traditional */}
            <div className="card p-8">
              <div className="text-base font-bold mb-6" style={{ color: 'var(--foreground-muted)', fontFamily: "'Space Grotesk', sans-serif" }}>
                Traditional Apps
              </div>
              <div className="space-y-4">
                {COMPARE_ROWS.map((row, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <XCircle size={18} style={{ color: 'var(--error)', flexShrink: 0 }} />
                    <span className="text-sm line-through" style={{ color: 'var(--foreground-muted)' }}>{row.label}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* YatraX */}
            <div
              className="p-8 rounded-2xl relative overflow-hidden"
              style={{
                background: 'linear-gradient(145deg, #0B1830, #0F2351)',
                border: '1px solid rgba(37,99,235,0.3)',
                boxShadow: '0 0 40px rgba(37,99,235,0.15)',
              }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-30" style={{ background: '#2563EB', transform: 'translate(30%, -30%)' }} />
              <div className="relative">
                <div className="flex items-center gap-2 mb-6">
                  <Train size={18} className="text-blue-400" />
                  <span className="text-base font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>YatraX AI</span>
                </div>
                <div className="space-y-4">
                  {COMPARE_ROWS.map((row, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle size={18} style={{ color: '#22D3EE', flexShrink: 0 }} />
                      <span className="text-sm text-white/80">{row.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ AI SHOWCASE ══════════════════════════════════════════════════════ */}
      <section className="py-24" style={{ background: 'var(--background-2)' }}>
        <div className="max-w-5xl mx-auto px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-widest mb-4 block" style={{ color: '#8B5CF6' }}>AI Intelligence</span>
          <h2 className="text-4xl sm:text-5xl font-black mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--foreground)' }}>
            Ask anything.<br />
            <span style={{ background: 'linear-gradient(135deg,#8B5CF6,#2563EB)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Get instant answers.
            </span>
          </h2>
          <p className="text-base mb-12 max-w-2xl mx-auto" style={{ color: 'var(--foreground-muted)' }}>
            Speak or type in English, Hindi, or Marathi. YatraX AI understands context, remembers your preferences, and gives you actionable responses — not just links.
          </p>
          {/* Example queries */}
          <div className="grid sm:grid-cols-3 gap-4 mb-12">
            {[
              { query: '"Find me the cheapest bus to Mumbai tomorrow"', res: 'MSRTC Shivneri · ₹280 · 18 seats · On time 89%', color: '#2563EB' },
              { query: '"Is my train on time?"', res: 'Shatabdi Express 12002 · On time ✓ · Platform 3', color: '#8B5CF6' },
              { query: '"सबसे सुरक्षित रास्ता दिखाओ"', res: 'Safety score 96% · Women\'s coach available · SOS active', color: '#22D3EE' },
            ].map((ex, i) => (
              <div key={i} className="card-glow p-6 text-left">
                <div
                  className="text-xs font-medium mb-3 px-2 py-1 rounded-lg inline-block"
                  style={{ background: `${ex.color}12`, color: ex.color }}
                >
                  🎤 User query
                </div>
                <p className="text-sm italic mb-4" style={{ color: 'var(--foreground)' }}>{ex.query}</p>
                <div className="h-px mb-4" style={{ background: 'var(--border)' }} />
                <div
                  className="text-xs font-medium mb-2 px-2 py-1 rounded-lg inline-block"
                  style={{ background: 'rgba(37,99,235,0.1)', color: 'var(--primary)' }}
                >
                  ✦ AI Response
                </div>
                <p className="text-sm font-medium" style={{ color: ex.color }}>{ex.res}</p>
              </div>
            ))}
          </div>
          <button onClick={() => onNavigate('assistant')} className="btn-primary text-base px-8 py-4 rounded-2xl" style={{ background: 'linear-gradient(135deg, #8B5CF6, #2563EB)' }}>
            <Mic size={18} /> Try AI Assistant <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* ══ TESTIMONIALS ═════════════════════════════════════════════════════ */}
      <section className="py-24" style={{ background: 'var(--background)' }}>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-widest mb-4 block" style={{ color: 'var(--primary)' }}>Loved By Travellers</span>
          <h2 className="text-4xl font-black mb-14" style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--foreground)' }}>
            Trusted by <span style={{ background: 'linear-gradient(135deg,#2563EB,#22D3EE)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>2.4M+ travellers</span>
          </h2>
          <div className="card p-10 mb-8" style={{ boxShadow: 'var(--shadow-lg)' }}>
            <div className="flex justify-center mb-4 gap-1">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={20} fill="#F59E0B" stroke="none" />)}
            </div>
            <p className="text-xl leading-relaxed mb-8 italic" style={{ color: 'var(--foreground)' }}>
              "{TESTIMONIALS[activeTestimonial].text}"
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white text-sm"
                style={{ background: `linear-gradient(135deg, ${TESTIMONIALS[activeTestimonial].color}, ${TESTIMONIALS[activeTestimonial].color}90)` }}>
                {TESTIMONIALS[activeTestimonial].avatar}
              </div>
              <div className="text-left">
                <div className="font-bold text-sm" style={{ color: 'var(--foreground)' }}>{TESTIMONIALS[activeTestimonial].name}</div>
                <div className="text-xs" style={{ color: 'var(--foreground-muted)' }}>{TESTIMONIALS[activeTestimonial].role}</div>
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button key={i} onClick={() => setActiveTestimonial(i)}
                className="h-2 rounded-full transition-all duration-300"
                style={{ width: i === activeTestimonial ? '24px' : '8px', background: i === activeTestimonial ? 'var(--primary)' : 'var(--border)' }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ══ FAQ ══════════════════════════════════════════════════════════════ */}
      <section className="py-24" style={{ background: 'var(--background-2)' }}>
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-widest mb-3 block" style={{ color: 'var(--primary)' }}>FAQ</span>
            <h2 className="text-4xl font-black" style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--foreground)' }}>
              Common questions
            </h2>
          </div>
          <div className="space-y-3">
            {FAQ.map((item, i) => (
              <div key={i} className="card overflow-hidden">
                <button
                  className="w-full flex items-center justify-between p-5 text-left gap-4"
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                >
                  <span className="font-semibold text-sm" style={{ color: 'var(--foreground)' }}>{item.q}</span>
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all"
                    style={{
                      background: activeFaq === i ? 'var(--primary)' : 'var(--muted)',
                      color: activeFaq === i ? 'white' : 'var(--foreground-muted)',
                      transform: activeFaq === i ? 'rotate(45deg)' : 'rotate(0)',
                    }}
                  >
                    +
                  </div>
                </button>
                {activeFaq === i && (
                  <div className="px-5 pb-5">
                    <div className="h-px mb-4" style={{ background: 'var(--border)' }} />
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--foreground-muted)' }}>{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TECHNOLOGY STACK ════════════════════════════════════════════════ */}
      <section id="about" className="py-24" style={{ background: 'var(--background-2)', borderTop: '1px solid rgba(37,99,235,0.1)' }}>
        <div className="max-w-5xl mx-auto px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-widest mb-3 block" style={{ color: '#22D3EE' }}>ENGINEERING EXCELLENCE</span>
          <h2 className="text-4xl font-black text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            The Hackathon Technology Stack
          </h2>
          <p className="text-base text-white/60 max-w-xl mx-auto mb-14">
            A state-of-the-art full-stack architecture built for high-performance scale and cross-operator synchronization.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                title: "Frontend Core",
                tech: "React + Next.js",
                desc: "Vite dev compilation framework with TypeScript support.",
                icon: "⚛️"
              },
              {
                title: "Styling & Motion",
                tech: "Tailwind CSS",
                desc: "Curated dark futurism theme with GPU-accelerated micro-animations.",
                icon: "🎨"
              },
              {
                title: "Relational Database",
                tech: "PostgreSQL + Prisma",
                desc: "Robust relational database model schemas tracking seat logs and SOS triggers.",
                icon: "🗄️"
              },
              {
                title: "Backend Engine",
                tech: "Node.js + Express",
                desc: "AI recommendation planning heuristics with NLP mock command parsing.",
                icon: "⚡"
              }
            ].map((stack, i) => (
              <div key={i} className="card-glow p-6 text-left relative overflow-hidden bg-black/40 border border-white/5 rounded-2xl flex flex-col justify-between">
                <div className="text-2xl mb-4">{stack.icon}</div>
                <div>
                  <h4 className="text-xs font-bold text-white/40 uppercase tracking-wider">{stack.title}</h4>
                  <h3 className="text-base font-black text-white mt-1 mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{stack.tech}</h3>
                  <p className="text-[11px] text-white/50 leading-relaxed">{stack.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FINAL CTA ════════════════════════════════════════════════════════ */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div
            className="rounded-3xl p-14 text-center relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #081A3A 0%, #0F2D68 60%, #0B1830 100%)',
              boxShadow: '0 40px 100px rgba(8,26,58,0.6), inset 0 1px 0 rgba(255,255,255,0.05)',
            }}
          >
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 left-0 w-80 h-80 rounded-full blur-3xl opacity-15" style={{ background: '#2563EB', transform: 'translate(-40%, -40%)' }} />
              <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full blur-3xl opacity-10" style={{ background: '#22D3EE', transform: 'translate(40%, 40%)' }} />
            </div>
            <div className="relative">
              <div className="flex justify-center mb-6">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center animate-glow"
                  style={{ background: 'linear-gradient(135deg, #2563EB, #22D3EE)' }}
                >
                  <Train size={28} className="text-white" />
                </div>
              </div>
              <h2 className="text-4xl sm:text-5xl font-black text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Ready to travel smarter?
              </h2>
              <p className="text-blue-200/70 text-lg mb-10 max-w-xl mx-auto">
                Plan your next journey with AI. Free forever for individual travellers.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={() => onNavigate('auth')}
                  className="btn-primary text-base px-8 py-4 rounded-2xl"
                  style={{ background: 'linear-gradient(135deg, #2563EB, #22D3EE)', color: '#060e1f', fontWeight: '700' }}
                >
                  Start Exploring <ArrowRight size={18} />
                </button>
                <button
                  onClick={() => onNavigate('dashboard')}
                  className="text-base px-8 py-4 rounded-2xl font-semibold transition-all border text-white/70 hover:text-white hover:bg-white/10 flex items-center gap-2"
                  style={{ borderColor: 'rgba(255,255,255,0.15)' }}
                >
                  <LayoutDashboard size={17} />
                  Launch Live Demo
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
