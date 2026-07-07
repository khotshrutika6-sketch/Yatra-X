import React, { useEffect, useRef, useState } from 'react';
import { Mic, Sparkles, Train, Bus, Car, Navigation, Shield, Star, HelpCircle } from 'lucide-react';

const TIMELINE_CARDS = [
  {
    title: "Speak Destination",
    icon: <Mic className="text-cyan-400" size={20} />,
    desc: "Speak naturally in Hindi, English, or Marathi. AI parses origin, destination, time, and transit modes immediately.",
    color: "from-blue-500/20 to-cyan-500/20",
    badge: "Voice Assist"
  },
  {
    title: "AI Compares Route",
    icon: <Sparkles className="text-blue-400" size={20} />,
    desc: "YatraX queries railways, government buses, local metro, and private operators concurrently to compile paths.",
    color: "from-cyan-500/20 to-teal-500/20",
    badge: "Multi-Scan"
  },
  {
    title: "Reserve Seat",
    icon: <span className="text-sm">💺</span>,
    desc: "Verify window/aisle layouts, select target spots, lock details in database, and pay securely via Razorpay.",
    color: "from-blue-600/20 to-indigo-600/20",
    badge: "Instant Lock"
  },
  {
    title: "Live GPS Tracking",
    icon: <Navigation className="text-indigo-400" size={20} />,
    desc: "Track live coordinates on map overlays with millisecond updates, speed, delays, and ETA calculations.",
    color: "from-indigo-500/20 to-purple-500/20",
    badge: "GPS Streaming"
  },
  {
    title: "Travel Safely",
    icon: <Shield className="text-green-400" size={20} />,
    desc: "Share real-time coordinates with emergency contacts, trigger SOS signals, and record review ratings.",
    color: "from-purple-500/20 to-emerald-500/20",
    badge: "SOS Shield"
  }
];

export default function JourneyTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visibleIdx, setVisibleIdx] = useState<number[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = parseInt(entry.target.getAttribute('data-idx') || '0');
            setVisibleIdx(prev => prev.includes(idx) ? prev : [...prev, idx]);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
    );

    const cards = containerRef.current?.querySelectorAll('.timeline-card');
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="py-24 relative overflow-hidden" 
      style={{ 
        background: 'linear-gradient(180deg, #060e1f 0%, #081328 100%)',
        borderBottom: '1px solid rgba(37,99,235,0.1)' 
      }}
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[160px] opacity-5 bg-blue-500 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3 block">JOURNEY WORKFLOW</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            How YatraX Works
          </h2>
          <p className="text-base text-white/60 max-w-lg mx-auto mt-3">
            From single voice command to secure destination arrival—completed in seconds.
          </p>
        </div>

        {/* Timeline Path (Desktop horizontal timeline) */}
        <div className="hidden lg:grid grid-cols-5 gap-4 relative py-8">
          {/* Connecting glowing track line */}
          <div className="absolute top-[52px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-blue-500/20 via-cyan-400/40 to-emerald-500/20 z-0" />

          {TIMELINE_CARDS.map((card, idx) => {
            const isVisible = visibleIdx.includes(idx);
            return (
              <div 
                key={idx} 
                data-idx={idx}
                className={`timeline-card relative z-10 transition-all duration-700 ease-out flex flex-col items-center text-center ${
                  isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
                }`}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                {/* Node icon */}
                <div className={`w-12 h-12 rounded-full flex items-center justify-center border bg-slate-950 transition-all duration-500 ${
                  isVisible 
                    ? 'border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.3)] text-cyan-300 scale-110' 
                    : 'border-white/10 text-white/30'
                }`}>
                  {card.icon}
                </div>

                {/* Arrow indicator */}
                <span className="text-[9px] font-mono tracking-widest uppercase text-cyan-400 mt-3 font-bold">{card.badge}</span>
                
                {/* Card box */}
                <div className="mt-4 p-4 rounded-2xl bg-black/40 border border-white/5 relative overflow-hidden flex-1 flex flex-col justify-between">
                  <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${card.color}`} />
                  <div>
                    <h4 className="text-sm font-black text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{card.title}</h4>
                    <p className="text-[10px] sm:text-[11px] text-white/50 leading-relaxed mt-2">{card.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Timeline Path (Mobile vertical timeline) */}
        <div className="lg:hidden flex flex-col gap-6 relative pl-6 border-l border-white/10">
          {TIMELINE_CARDS.map((card, idx) => {
            const isVisible = visibleIdx.includes(idx);
            return (
              <div 
                key={idx} 
                data-idx={idx}
                className={`timeline-card relative transition-all duration-700 ease-out flex gap-4 text-left ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'
                }`}
              >
                {/* Connecting node dot overlay */}
                <div className={`absolute -left-[31px] w-4.5 h-4.5 rounded-full border bg-slate-950 flex items-center justify-center transition-all ${
                  isVisible ? 'border-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.4)] text-cyan-300' : 'border-white/10 text-white/30'
                }`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                </div>

                {/* Left icon wrapper */}
                <div className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/15 bg-black/30 text-white/80 shrink-0">
                  {card.icon}
                </div>

                {/* Content */}
                <div className="flex-1 p-4 rounded-xl bg-black/30 border border-white/5 relative overflow-hidden">
                  <div className={`absolute top-0 left-0 bottom-0 w-[2px] bg-gradient-to-b ${card.color}`} />
                  <span className="text-[8px] font-mono tracking-widest text-cyan-400 uppercase font-black">{card.badge}</span>
                  <h4 className="text-xs font-bold text-white mt-1">{card.title}</h4>
                  <p className="text-[10px] text-white/50 mt-1 leading-relaxed">{card.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
