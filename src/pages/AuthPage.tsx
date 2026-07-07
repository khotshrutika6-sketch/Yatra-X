import React, { useState } from 'react';
import { Train, User, MapPin, Bus, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import type { Page } from '../components/layout/Navbar';

interface AuthPageProps {
  onNavigate: (page: Page) => void;
  onSelectDemoUser: () => void;
}

export default function AuthPage({ onNavigate, onSelectDemoUser }: AuthPageProps) {
  const [loading, setLoading] = useState(false);

  const handleContinueAsDemo = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSelectDemoUser();
      onNavigate('dashboard');
    }, 1000);
  };

  return (
    <div className="pt-20 pb-12 min-h-screen flex items-center justify-center" style={{ background: 'var(--background)' }}>
      <div className="max-w-md w-full px-4">
        
        <div
          className="rounded-3xl overflow-hidden shadow-2xl p-8 space-y-6"
          style={{ 
            background: 'var(--card)', 
            border: '1px solid var(--card-border)',
            boxShadow: '0 24px 64px rgba(0,0,0,0.6)' 
          }}
        >
          {/* Header Logo */}
          <div className="flex items-center justify-center gap-2.5 mb-2">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #2563EB, #22D3EE)' }}
            >
              <Train size={16} className="text-white" />
            </div>
            <span className="font-bold text-xl text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Yatra<span className="text-cyan-400">X</span>
            </span>
          </div>

          <div className="text-center space-y-1">
            <h2 className="text-lg font-black text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Demo Login Workspace
            </h2>
            <p className="text-xs text-white/50">Experience YatraX with a pre-configured commuter account</p>
          </div>

          {/* User Profile Card */}
          <div 
            className="p-5 rounded-2xl space-y-4 relative overflow-hidden"
            style={{ 
              background: 'rgba(37,99,235,0.06)', 
              border: '1px solid rgba(37,99,235,0.2)' 
            }}
          >
            <div className="flex items-center gap-3">
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white text-base shadow-md"
                style={{ background: 'linear-gradient(135deg, #8B5CF6, #2563EB)' }}
              >
                SK
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Shrutika Khot</h3>
                <p className="text-[11px] text-white/40">Student Commuter</p>
              </div>
            </div>

            <div className="h-px bg-white/5" />

            {/* Profile fields */}
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-white/40">Institution:</span>
                <span className="font-medium text-white">Sanjay Ghodawat University</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Home Station:</span>
                <span className="font-medium text-white flex items-center gap-1"><MapPin size={10} className="text-cyan-400" /> Sangli</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Daily Commute:</span>
                <span className="font-medium text-white flex items-center gap-1"><Bus size={10} className="text-blue-400" /> Sangli ↔ SGU</span>
              </div>
            </div>
          </div>

          {/* Core Action */}
          <button
            onClick={handleContinueAsDemo}
            disabled={loading}
            className="w-full btn-primary py-4 rounded-2xl justify-center font-bold text-sm shadow-lg flex items-center gap-2"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Loading Workspace...
              </span>
            ) : (
              <>
                <Sparkles size={16} />
                Continue as Demo User
                <ArrowRight size={16} />
              </>
            )}
          </button>

          {/* Quick info note */}
          <div className="text-center">
            <span className="text-[10px] text-white/30 flex items-center justify-center gap-1">
              <CheckCircle2 size={10} className="text-green-400" /> Hackathon mode active · No typing required
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}
