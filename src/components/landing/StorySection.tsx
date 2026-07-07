import React, { useState, useEffect } from 'react';
import { Bus, Users, Clock, HelpCircle, Navigation, Star, ArrowRight } from 'lucide-react';

const STORY_SLIDES = [
  {
    title: "Every morning,",
    highlight: "millions of commuters",
    sub: "begin their daily journey across India's cities and towns.",
    icon: <Users className="w-8 h-8 text-blue-400" />,
    step: 0
  },
  {
    title: "Many wait in anxiety,",
    highlight: "without knowing",
    sub: "when the next bus or train will actually arrive at the platform.",
    icon: <Clock className="w-8 h-8 text-amber-400" />,
    step: 1
  },
  {
    title: "Vehicles arrive",
    highlight: "already overcrowded,",
    sub: "making daily transit exhausting and stressful for students and workers.",
    icon: <Bus className="w-8 h-8 text-red-400" />,
    step: 2
  },
  {
    title: "Commuters arrive late",
    highlight: "to college & work,",
    sub: "costing them valuable learning hours, productivity, and peace of mind.",
    icon: <HelpCircle className="w-8 h-8 text-purple-400" />,
    step: 3
  },
  {
    title: "Families cannot track",
    highlight: "their loved ones,",
    sub: "leaving them worried until a safe arrival call is received.",
    icon: <Navigation className="w-8 h-8 text-cyan-400" />,
    step: 4
  },
  {
    title: "What if transit",
    highlight: "could be smarter?",
    sub: "What if you knew the exact seats, timing, and safety index in advance?",
    icon: <Star className="w-8 h-8 text-green-400 animate-spin" style={{ animationDuration: '4s' }} />,
    step: 5
  },
  {
    title: "Introducing",
    highlight: "YatraX AI.",
    sub: "The voice-first mobility assistant making Indian travel predictable, safe, and seamless.",
    icon: <span className="text-3xl">🚀</span>,
    step: 6
  }
];

export default function StorySection() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [fade, setFade] = useState('in');

  useEffect(() => {
    const timer = setInterval(() => {
      setFade('out');
      setTimeout(() => {
        setSlideIdx(prev => (prev + 1) % STORY_SLIDES.length);
        setFade('in');
      }, 500); // 500ms fade transition
    }, 4500); // 4.5 seconds slide timer

    return () => clearInterval(timer);
  }, []);

  const slide = STORY_SLIDES[slideIdx];

  return (
    <section 
      className="py-24 relative overflow-hidden" 
      style={{ 
        background: 'linear-gradient(180deg, #060e1f 0%, #081328 100%)',
        borderBottom: '1px solid rgba(37,99,235,0.1)' 
      }}
    >
      {/* Background glow details */}
      <div className="absolute top-1/4 left-0 w-80 h-80 rounded-full blur-[120px] opacity-10 bg-blue-500 pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full blur-[120px] opacity-10 bg-cyan-500 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Animated bus stop illustration */}
          <div className="relative rounded-3xl p-8 bg-black/40 border border-white/5 shadow-2xl overflow-hidden aspect-[4/3] flex items-center justify-center">
            {/* Dark grid background */}
            <div className="absolute inset-0 opacity-5 pointer-events-none" 
              style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '16px 16px' }} />

            {/* Simulated Animated Bus Shelter Scene */}
            <div className="relative w-full h-full flex flex-col justify-end pb-8">
              {/* Stars / Twinkling particles in background */}
              <div className="absolute inset-x-0 top-0 h-40">
                <div className="absolute top-10 left-[20%] w-1.5 h-1.5 bg-white rounded-full animate-ping" />
                <div className="absolute top-20 left-[60%] w-1 h-1 bg-white rounded-full opacity-60 animate-pulse" />
                <div className="absolute top-14 left-[80%] w-1 h-1 bg-white rounded-full opacity-40 animate-pulse" style={{ animationDelay: '1s' }} />
              </div>

              {/* Ticking Clock (Problem Indicator) */}
              <div className="absolute top-6 right-6 w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-black/50">
                <div className="relative w-8 h-8 rounded-full border-2 border-amber-500/50 flex items-center justify-center">
                  <div className="absolute w-0.5 h-3 bg-amber-500 rounded-full origin-bottom -translate-y-1.5 rotate-45 animate-spin" style={{ animationDuration: '6s' }} />
                  <div className="absolute w-0.5 h-2.5 bg-amber-500/80 rounded-full origin-bottom -translate-y-1.25 rotate-[160deg] animate-spin" style={{ animationDuration: '30s' }} />
                </div>
              </div>

              {/* Horizon Road */}
              <div className="w-full h-6 bg-slate-900 border-t border-white/10 relative">
                {/* Dashed highway lines */}
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] border-t border-dashed border-white/20" />
              </div>

              {/* Animated Buses passing */}
              {/* Bus 1 (Overcrowded state indicator) */}
              <div 
                className="absolute bottom-6 left-[-180px] w-40 h-16 bg-red-600/20 border border-red-500/30 rounded-lg flex flex-col justify-between p-2"
                style={{
                  animation: 'bus-run-slow 20s linear infinite',
                  animationDelay: slideIdx === 2 ? '0s' : '4s',
                  opacity: slideIdx === 2 ? 0.9 : 0.4
                }}
              >
                <div className="flex gap-1.5">
                  <div className="w-6 h-5 bg-black/40 rounded flex items-center justify-center text-[7px] text-red-300 font-bold">MSRTC</div>
                  <div className="flex-1 flex gap-0.5 items-end justify-center">
                    {/* Crowded silhouette indicators */}
                    <div className="w-1 h-4 bg-white/40 rounded-t" />
                    <div className="w-1.5 h-5 bg-white/40 rounded-t" />
                    <div className="w-1 h-3.5 bg-white/40 rounded-t" />
                    <div className="w-1.5 h-4 bg-white/40 rounded-t" />
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex gap-0.5">
                    <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse" />
                    <div className="w-1 h-1 bg-red-500 rounded-full" />
                  </div>
                  <span className="text-[7px] text-red-400 font-extrabold animate-pulse">OVERLOADED</span>
                </div>
              </div>

              {/* Bus Stop Shelter Illustration */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-48 h-28 border-b-4 border-slate-700 flex flex-col justify-end items-center">
                {/* Shelter Roof */}
                <div className="w-52 h-2.5 bg-gradient-to-r from-slate-800 to-slate-700 rounded-t border-b border-white/5 shadow-md" />
                <div className="w-48 h-1 bg-slate-900" />

                {/* Back glass panels */}
                <div className="w-44 flex-1 border-x border-t border-white/10 bg-slate-500/5 flex items-center justify-around px-2 relative">
                  {/* Commuter silhouettes waiting */}
                  <div className="flex items-end gap-2 z-10">
                    <div className="w-4 h-12 bg-slate-500/35 rounded-t-lg relative">
                      <div className="w-3.5 h-3.5 bg-slate-500/35 rounded-full absolute -top-4 left-0" />
                    </div>
                    <div className="w-4.5 h-14 bg-slate-500/35 rounded-t-lg relative">
                      <div className="w-4 h-4 bg-slate-500/35 rounded-full absolute -top-4.5 left-0.25" />
                    </div>
                    <div className="w-3.5 h-10 bg-slate-500/25 rounded-t-lg relative">
                      <div className="w-3 h-3 bg-slate-500/25 rounded-full absolute -top-3 left-0.25" />
                    </div>
                  </div>
                  {/* Digital Clock */}
                  <div className="absolute top-2 right-4 text-[7px] text-amber-500 font-mono tracking-wider animate-pulse bg-black/60 px-1 rounded">
                    08:15 AM
                  </div>
                </div>

                {/* Shelter pillars */}
                <div className="w-44 flex justify-between h-4">
                  <div className="w-1.5 h-full bg-slate-700" />
                  <div className="w-1.5 h-full bg-slate-700" />
                </div>
              </div>

              {/* Text tag overlays based on slide progress */}
              <div className="absolute top-6 left-6 flex flex-col gap-1.5 items-start">
                <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold border transition-all duration-500 ${
                  slideIdx === 1 ? 'bg-amber-500/20 text-amber-400 border-amber-500/30 translate-x-0 opacity-100' : 'opacity-0 -translate-x-4 pointer-events-none'
                }`}>
                  ⏳ Real-time data missing
                </span>
                <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold border transition-all duration-500 ${
                  slideIdx === 2 ? 'bg-red-500/20 text-red-400 border-red-500/30 translate-x-0 opacity-100' : 'opacity-0 -translate-x-4 pointer-events-none'
                }`}>
                  ⚠️ Overcrowded transit
                </span>
                <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold border transition-all duration-500 ${
                  slideIdx === 4 ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30 translate-x-0 opacity-100' : 'opacity-0 -translate-x-4 pointer-events-none'
                }`}>
                  📍 Missing live coordinates
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Animated storytelling heading */}
          <div className="text-left flex flex-col justify-center h-full min-h-[300px]">
            {/* Story icon indicator */}
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-white/5 border border-white/10 mb-6 transition-all duration-500 ${
              fade === 'in' ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
            }`}>
              {slide.icon}
            </div>

            {/* Slide title */}
            <div className="space-y-4">
              <h3 
                className={`text-4xl sm:text-5xl font-black text-white leading-tight tracking-tight transition-all duration-500 ${
                  fade === 'in' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {slide.title}
                <br />
                <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                  {slide.highlight}
                </span>
              </h3>
              
              <p 
                className={`text-base sm:text-lg text-white/60 leading-relaxed max-w-md transition-all duration-500 ${
                  fade === 'in' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: '150ms' }}
              >
                {slide.sub}
              </p>
            </div>

            {/* Slide progress bars */}
            <div className="flex gap-1.5 mt-10">
              {STORY_SLIDES.map((_, i) => (
                <div 
                  key={i} 
                  onClick={() => { setFade('out'); setTimeout(() => { setSlideIdx(i); setFade('in'); }, 400); }}
                  className="h-1 rounded-full cursor-pointer transition-all duration-500" 
                  style={{
                    width: i === slideIdx ? '32px' : '8px',
                    background: i === slideIdx ? 'var(--primary)' : 'rgba(255,255,255,0.1)'
                  }}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
