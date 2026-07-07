import React from 'react';
import { Sparkles, Check, ChevronRight, Star, ArrowRight } from 'lucide-react';
import type { Page } from '../components/layout/Navbar';

interface ComparePageProps {
  onNavigate: (page: Page) => void;
  onSelectBus: (busName: string) => void;
}

export default function ComparePage({ onNavigate, onSelectBus }: ComparePageProps) {
  
  const handleReserve = (busName: string) => {
    onSelectBus(busName);
    onNavigate('details'); // details is repurposed as Seat Selection
  };

  const buses = [
    {
      id: 'bus1',
      name: 'Kolhapur → Pune',
      tag: 'Best Choice',
      eta: '12 min',
      seats: '16',
      fare: '₹35',
      comfort: 5,
      aiScore: '98%',
      crowd: 'Low',
      color: '#2563EB',
      bgLight: 'rgba(37,99,235,0.06)',
      border: 'rgba(37,99,235,0.25)',
      reasons: ['Lowest crowd level today', 'Window seats available', 'Matches SGU class timings', 'Cheapest comfortable pickup']
    },
    {
      id: 'bus2',
      name: 'Kolhapur → Sangli',
      tag: 'Crowded',
      eta: '6 min',
      seats: '2',
      fare: '₹30',
      comfort: 2,
      aiScore: '76%',
      crowd: 'High',
      color: '#EF4444',
      bgLight: 'rgba(239,68,68,0.04)',
      border: 'rgba(239,68,68,0.15)',
      reasons: ['Extremely crowded', 'Only standing room left']
    },
    {
      id: 'bus3',
      name: 'Kolhapur → Mumbai',
      tag: 'Best Comfort',
      eta: '18 min',
      seats: '31',
      fare: '₹45',
      comfort: 4,
      aiScore: '89%',
      crowd: 'Medium',
      color: '#8B5CF6',
      bgLight: 'rgba(139,92,246,0.04)',
      border: 'rgba(139,92,246,0.15)',
      reasons: ['Higher fare price', 'Extra delay expected due to bypass road traffic']
    }
  ];

  return (
    <div className="pt-20 pb-12 min-h-screen" style={{ background: 'var(--background)' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="mb-8 pt-4">
          <h1 className="text-2xl sm:text-3xl font-black mb-1.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Smart Bus Discovery
          </h1>
          <p className="text-xs font-semibold text-white/50">
            Comparing route options passing SGU corridor stop
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          
          {/* Main Comparison Lists (2/3) */}
          <div className="md:col-span-2 space-y-4">
            {buses.map((bus) => (
              <div
                key={bus.id}
                className="card p-5 transition-all hover:scale-[1.01]"
                style={{
                  background: bus.id === 'bus1' ? 'linear-gradient(145deg, #0B1830, #0F2351)' : 'var(--card)',
                  borderColor: bus.id === 'bus1' ? 'rgba(37,99,235,0.35)' : 'var(--card-border)',
                  boxShadow: bus.id === 'bus1' ? '0 12px 32px rgba(37,99,235,0.15)' : undefined
                }}
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Bus size={16} style={{ color: bus.color }} />
                      <span className="font-bold text-sm text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                        {bus.name}
                      </span>
                      <span
                        className="badge text-[9px] px-1.5 py-0.5"
                        style={{
                          background: bus.id === 'bus1' ? 'rgba(16,185,129,0.15)' : bus.id === 'bus2' ? 'rgba(239,68,68,0.15)' : 'rgba(139,92,246,0.15)',
                          color: bus.id === 'bus1' ? 'var(--success)' : bus.id === 'bus2' ? 'var(--error)' : '#8B5CF6'
                        }}
                      >
                        {bus.tag}
                      </span>
                    </div>
                    <div className="text-[10px] text-white/40">State Transit Corp · SGU Corridor</div>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-black text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{bus.fare}</span>
                    <p className="text-[9px] text-white/40">standard fare</p>
                  </div>
                </div>

                {/* Quick details */}
                <div className="grid grid-cols-4 gap-2 mb-4 text-center">
                  <div className="bg-white/5 rounded-xl p-2">
                    <div className="text-[8px] text-white/40 mb-0.5">ETA</div>
                    <div className="text-xs font-bold text-white">{bus.eta}</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-2">
                    <div className="text-[8px] text-white/40 mb-0.5">Seats</div>
                    <div className="text-xs font-bold text-white">{bus.seats}</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-2">
                    <div className="text-[8px] text-white/40 mb-0.5">Comfort</div>
                    <div className="text-xs font-bold text-white flex justify-center gap-0.5">
                      {Array.from({ length: bus.comfort }).map((_, i) => (
                        <Star key={i} size={8} fill="#F59E0B" stroke="none" />
                      ))}
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-2">
                    <div className="text-[8px] text-white/40 mb-0.5">AI Confidence</div>
                    <div className="text-xs font-bold text-white" style={{ color: bus.color }}>{bus.aiScore}</div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleReserve(bus.name)}
                    className="flex-1 btn-primary py-2.5 rounded-xl text-xs justify-center font-bold"
                    style={{ background: bus.id === 'bus1' ? undefined : 'var(--muted)' }}
                  >
                    Select Seat &amp; Book
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* AI Recommendation Summary Highlight Panel (1/3) */}
          <div className="space-y-4">
            
            {/* Top AI Highlight Card */}
            <div 
              className="p-5 rounded-3xl space-y-4"
              style={{
                background: 'linear-gradient(145deg, #0B1830, #0F2351)',
                border: '1px solid rgba(34,211,238,0.3)',
                boxShadow: '0 8px 32px rgba(34,211,238,0.08)'
              }}
            >
              <div className="flex items-center gap-2 text-cyan-400">
                <Sparkles size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">AI Recommendation</span>
              </div>
              
              <div>
                <h3 className="font-bold text-sm text-white mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Kolhapur → Pune
                </h3>
                <p className="text-[10px] text-white/50">Optimal commute option for SGU morning arrivals</p>
              </div>

              <div className="space-y-2 text-xs">
                {buses[0].reasons.map((r, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="text-cyan-400">✓</span>
                    <span className="text-white/80">{r}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick stats details summary */}
            <div className="card p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white/40 mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Traffic &amp; Weather Info
              </h3>
              <div className="space-y-2 text-xs text-white/70">
                <div className="flex justify-between">
                  <span>Current corridor delay:</span>
                  <span className="font-bold text-green-400">None (+0m)</span>
                </div>
                <div className="flex justify-between">
                  <span>Road condition:</span>
                  <span className="font-bold text-white">Dry</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* ── Signature Comparison Table Grid ── */}
        <div className="card p-6 overflow-x-auto">
          <h2 className="font-bold text-base mb-4 text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Signature Comparison Metrics
          </h2>
          <table className="w-full text-xs text-left text-white/80">
            <thead>
              <tr className="border-b border-white/10">
                <th className="py-2.5 font-bold">Metric</th>
                <th className="py-2.5 font-bold text-blue-400 text-center">Bus A (Pune)</th>
                <th className="py-2.5 font-bold text-red-400 text-center">Bus B (Sangli)</th>
                <th className="py-2.5 font-bold text-purple-400 text-center">Bus C (Mumbai)</th>
              </tr>
            </thead>
            <tbody>
              {[
                { m: 'Fare price', a: '₹35', b: '₹30', c: '₹45' },
                { m: 'Live Arrival ETA', a: '12 min', b: '6 min', c: '18 min' },
                { m: 'Seats left', a: '16 available', b: '2 available', c: '31 available' },
                { m: 'Comfort standard', a: '⭐⭐⭐⭐⭐', b: '⭐⭐', c: '⭐⭐⭐⭐' },
                { m: 'Crowd level', a: 'Low', b: 'High', c: 'Medium' },
                { m: 'AI Conf. Score', a: '98%', b: '76%', c: '89%' }
              ].map((row, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="py-3 font-semibold text-white/50">{row.m}</td>
                  <td className="py-3 font-bold text-center text-blue-400">{row.a}</td>
                  <td className="py-3 font-semibold text-center text-white/70">{row.b}</td>
                  <td className="py-3 font-semibold text-center text-white/70">{row.c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
