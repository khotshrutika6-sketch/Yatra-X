import React, { useState } from 'react';
import { ArrowLeft, User, Armchair, Sparkles } from 'lucide-react';
import type { Page } from '../components/layout/Navbar';

interface DetailsPageProps {
  onNavigate: (page: Page) => void;
  selectedBusName: string;
  onSelectSeat: (seatName: string) => void;
}

export default function DetailsPage({ onNavigate, selectedBusName, onSelectSeat }: DetailsPageProps) {
  const [selected, setSelected] = useState<string | null>(null);

  // Seat grid layout: 10 rows, 2 columns on left, 2 columns on right
  const leftRows = [
    ['1A', '1B'], ['2A', '2B'], ['3A', '3B'], ['4A', '4B'], ['5A', '5B'],
    ['6A', '6B'], ['7A', '7B'], ['8A', '8B'], ['9A', '9B'], ['10A', '10B']
  ];
  const rightRows = [
    ['1C', '1D'], ['2C', '2D'], ['3C', '3D'], ['4C', '4D'], ['5C', '5D'],
    ['6C', '6D'], ['7C', '7D'], ['8C', '8D'], ['9C', '9D'], ['10C', '10D']
  ];

  // Booked seats mock
  const bookedSeats = ['1B', '2A', '3D', '4C', '5B', '7A', '8D', '9C', '10B'];

  const handleSeatClick = (seat: string) => {
    if (bookedSeats.includes(seat)) return; // blocked
    setSelected(seat);
  };

  const handleConfirm = () => {
    const seat = selected || '12A'; // fallback
    onSelectSeat(seat);
    onNavigate('notifications'); // Redirecting to "payment" process (we'll make sure the router handles it)
  };

  return (
    <div className="pt-20 pb-12 min-h-screen" style={{ background: 'var(--background)' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header navigation */}
        <button
          onClick={() => onNavigate('compare')}
          className="flex items-center gap-1.5 text-xs font-semibold mb-6 pt-4 text-white/50"
        >
          <ArrowLeft size={14} /> Back to Search Results
        </button>

        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-black mb-1.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Seat Selection
          </h1>
          <p className="text-xs font-semibold text-white/50">
            {selectedBusName || 'Kolhapur → Pune'} Bus · Sanjay Ghodawat University route
          </p>
        </div>

        {/* Seat Layout Grid */}
        <div className="grid md:grid-cols-3 gap-6">

          {/* Bus seat layout column (2/3) */}
          <div className="md:col-span-2 card p-6 flex flex-col items-center">
            
            {/* Bus cockpit header */}
            <div className="w-full max-w-xs border-b border-white/10 pb-4 mb-6 flex justify-between items-center text-xs text-white/40">
              <span className="flex items-center gap-1">🚗 Dashboard / Front</span>
              <span className="flex items-center gap-1"><User size={14} className="text-zinc-600" /> Driver Seat</span>
            </div>

            {/* Simulated bus frame */}
            <div 
              className="w-full max-w-xs rounded-3xl p-4 space-y-4"
              style={{ background: 'rgba(37,99,235,0.02)', border: '1.5px solid rgba(37,99,235,0.15)' }}
            >
              
              {/* Layout Rows */}
              <div className="grid grid-cols-5 gap-3 text-center">
                {/* Column headers */}
                <div className="text-[10px] text-white/30">Window</div>
                <div className="text-[10px] text-white/30">Aisle</div>
                <div className="w-6" /> {/* Path */}
                <div className="text-[10px] text-white/30">Aisle</div>
                <div className="text-[10px] text-white/30">Window</div>

                {/* Draw 6 rows of mock seats */}
                {[
                  { left: ['3A', '3B'], right: ['3C', '3D'] },
                  { left: ['4A', '4B'], right: ['4C', '4D'] },
                  { left: ['5A', '5B'], right: ['5C', '5D'] },
                  { left: ['6A', '6B'], right: ['6C', '6D'] },
                  { left: ['7A', '7B'], right: ['7C', '7D'] },
                  { left: ['8A', '8B'], right: ['8C', '8D'] },
                ].map((row, idx) => (
                  <React.Fragment key={idx}>
                    {/* Left seats */}
                    {row.left.map(seat => {
                      const isBooked = bookedSeats.includes(seat);
                      const isSelected = selected === seat;
                      return (
                        <button
                          key={seat}
                          onClick={() => handleSeatClick(seat)}
                          disabled={isBooked}
                          className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-[10px] transition-all relative ${
                            isSelected ? 'bg-cyan-400 text-[#060e1f] scale-105 shadow-glow' :
                            isBooked ? 'bg-white/5 border border-white/5 text-white/10 cursor-not-allowed' :
                            'bg-white/10 hover:bg-white/15 border border-white/10 text-white'
                          }`}
                        >
                          {seat}
                        </button>
                      );
                    })}
                    
                    {/* Aisle Path */}
                    <div className="flex items-center justify-center text-[10px] text-white/20">|</div>

                    {/* Right seats */}
                    {row.right.map(seat => {
                      const isBooked = bookedSeats.includes(seat);
                      const isSelected = selected === seat;
                      return (
                        <button
                          key={seat}
                          onClick={() => handleSeatClick(seat)}
                          disabled={isBooked}
                          className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-[10px] transition-all relative ${
                            isSelected ? 'bg-cyan-400 text-[#060e1f] scale-105 shadow-glow' :
                            isBooked ? 'bg-white/5 border border-white/5 text-white/10 cursor-not-allowed' :
                            'bg-white/10 hover:bg-white/15 border border-white/10 text-white'
                          }`}
                        >
                          {seat}
                        </button>
                      );
                    })}
                  </React.Fragment>
                ))}

                {/* AI Recommended Seat Row (Row 12A) */}
                <button
                  onClick={() => handleSeatClick('12A')}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-[10px] transition-all relative ${
                    selected === '12A' || selected === null
                      ? 'bg-cyan-400 text-[#060e1f] scale-105 shadow-glow animate-glow'
                      : 'bg-white/10 border border-white/10 text-white'
                  }`}
                >
                  ⭐
                </button>
                <div className="w-10 text-[9px] font-bold text-cyan-400 flex items-center justify-center">12A</div>
                <div className="flex items-center justify-center text-[10px] text-white/20">|</div>
                <button
                  disabled
                  className="w-10 h-10 rounded-xl bg-white/5 text-white/10 cursor-not-allowed flex items-center justify-center font-bold text-[10px]"
                >
                  12B
                </button>
                <button
                  disabled
                  className="w-10 h-10 rounded-xl bg-white/5 text-white/10 cursor-not-allowed flex items-center justify-center font-bold text-[10px]"
                >
                  12C
                </button>
              </div>

            </div>

            {/* Seat Map Legend keys */}
            <div className="flex gap-4 mt-6 text-[10px] font-semibold text-white/60">
              <span className="flex items-center gap-1"><span className="w-3.5 h-3.5 rounded bg-cyan-400" /> Selected / Rec</span>
              <span className="flex items-center gap-1"><span className="w-3.5 h-3.5 rounded bg-white/10 border border-white/10" /> Available</span>
              <span className="flex items-center gap-1"><span className="w-3.5 h-3.5 rounded bg-white/5" /> Booked</span>
            </div>

          </div>

          {/* Right side checkout detail widget card (1/3) */}
          <div className="space-y-4">
            
            <div className="card p-5 space-y-4">
              <div className="flex items-center gap-2 text-cyan-400">
                <Sparkles size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">AI Window Recommendation</span>
              </div>
              <p className="text-[11px] leading-relaxed text-white/60">
                We've auto-selected seat <span className="text-white font-bold">12A</span>. This is your preferred left-side window seat. It has the lowest engine vibration and matches your default preferences.
              </p>
            </div>

            <div className="card p-5 space-y-4">
              <h3 className="font-bold text-sm text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Seat Details
              </h3>
              
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-white/40">Selected Seat:</span>
                  <span className="font-bold text-white">{selected || '12A (Window)'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">Seat Class:</span>
                  <span className="font-medium text-white">Window Comfort</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">Base Fare:</span>
                  <span className="font-bold text-white">₹35</span>
                </div>
              </div>

              <div className="h-px bg-white/5" />

              <button
                onClick={handleConfirm}
                className="w-full btn-primary py-3 rounded-xl justify-center font-bold text-xs"
              >
                Proceed to Payment (₹35)
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
