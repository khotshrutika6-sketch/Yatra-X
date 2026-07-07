import React, { useState } from 'react';
import {
  User, Mail, Phone, MapPin, Eye, Accessibility, Bell, Shield,
  CreditCard, Award, Calendar, BarChart3, Lock, LogOut
} from 'lucide-react';
import type { Page } from '../components/layout/Navbar';
import { TRAVEL_HISTORY } from '../data/dashboard';

interface ProfilePageProps {
  onNavigate: (page: Page) => void;
  highContrast: boolean;
  setHighContrast: (val: boolean) => void;
  textLarge: boolean;
  setTextLarge: (val: boolean) => void;
}

export default function ProfilePage({
  onNavigate,
  highContrast,
  setHighContrast,
  textLarge,
  setTextLarge,
}: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'history' | 'settings'>('overview');

  return (
    <div className="pt-20 pb-12 min-h-screen" style={{ background: 'var(--background)' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* User Card Header */}
        <div className="glass-card p-6 mb-8 pt-6 flex flex-col sm:flex-row items-center gap-6">
          {/* Avatar */}
          <div
            className="w-20 h-20 rounded-3xl flex items-center justify-center font-bold text-2xl text-white shadow-xl"
            style={{
              background: 'linear-gradient(135deg, #2563EB, #22D3EE)',
              boxShadow: '0 8px 32px rgba(37,99,235,0.25)'
            }}
          >
            PR
          </div>
          
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-2xl font-black mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Priya Rao
            </h1>
            <div className="flex flex-wrap justify-center sm:justify-start gap-3 text-xs mb-3" style={{ color: 'var(--foreground-muted)' }}>
              <span className="flex items-center gap-1"><Mail size={12} /> priya@sgu.edu.in</span>
              <span className="flex items-center gap-1"><Phone size={12} /> +91 98765 43210</span>
              <span className="flex items-center gap-1"><MapPin size={12} /> Pune, India</span>
            </div>
            <div className="flex justify-center sm:justify-start gap-2">
              <span className="badge badge-blue">Student Member</span>
              <span className="badge badge-green">✦ Verified Commuter</span>
            </div>
          </div>

          <button
            onClick={() => onNavigate('auth')}
            className="btn-ghost text-xs text-red-400 border border-red-500/20 hover:bg-red-500/10 px-3 py-1.5 rounded-xl shrink-0"
          >
            <LogOut size={13} /> Sign Out
          </button>
        </div>

        {/* Navigation tabs */}
        <div className="flex border-b mb-6" style={{ borderColor: 'var(--border)' }}>
          {['overview', 'history', 'settings'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className="px-5 py-3 text-xs font-semibold capitalize relative transition-colors"
              style={{ color: activeTab === tab ? 'var(--primary)' : 'var(--foreground-muted)' }}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5" style={{ background: 'var(--primary)' }} />
              )}
            </button>
          ))}
        </div>

        {/* Tab content loops */}
        {activeTab === 'overview' && (
          <div className="grid md:grid-cols-2 gap-6 animate-slide-up">
            
            {/* Travel Summary stats */}
            <div className="card p-5">
              <h3 className="font-bold text-sm mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Overview Metrics</h3>
              <div className="grid grid-cols-2 gap-3 text-center">
                {[
                  { label: 'Total Journeys', val: '48 trips', color: '#2563EB' },
                  { label: 'CO₂ Avoided', val: '142 kg', color: '#10B981' },
                  { label: 'Green Points', val: '3,840 pts', color: '#22D3EE' },
                  { label: 'Saved Capital', val: '₹6,400', color: '#F59E0B' },
                ].map((s, i) => (
                  <div key={i} className="p-3.5 rounded-xl" style={{ background: 'var(--muted)' }}>
                    <div className="text-[10px] text-white/40 mb-1">{s.label}</div>
                    <div className="text-sm font-black" style={{ color: s.color, fontFamily: "'Space Grotesk', sans-serif" }}>{s.val}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Commute info list */}
            <div className="card p-5">
              <h3 className="font-bold text-sm mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Designated Contacts</h3>
              <div className="space-y-3 text-xs">
                {[
                  { name: 'Priya Rao (Mother)', phone: '+91 98765 43210' },
                  { name: 'YatraX SOS Dispatcher', phone: '112 / 1091 Direct' },
                ].map((c, i) => (
                  <div key={i} className="flex justify-between items-center p-3 rounded-xl" style={{ background: 'var(--muted)' }}>
                    <div>
                      <span className="font-semibold text-white block mb-0.5">{c.name}</span>
                      <span className="text-[10px]" style={{ color: 'var(--foreground-muted)' }}>Priority SOS updates</span>
                    </div>
                    <span className="text-[10px] font-bold text-blue-400 bg-blue-600/10 px-2.5 py-1 rounded-lg">{c.phone}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* Travel History loop */}
        {activeTab === 'history' && (
          <div className="card p-6 animate-slide-up space-y-4">
            <h3 className="font-bold text-sm mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Journey History</h3>
            <div className="space-y-3">
              {TRAVEL_HISTORY.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-4 rounded-xl"
                  style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}
                >
                  <div>
                    <span className="font-semibold text-sm text-white block mb-0.5">
                      {item.from} → {item.to}
                    </span>
                    <span className="text-[10px]" style={{ color: 'var(--foreground-muted)' }}>
                      {item.transport} · {item.date}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-sm text-white block mb-0.5">₹{item.fare}</span>
                    <span className="badge badge-green text-[9px] px-1.5 py-0.5">Completed ✓</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Settings options */}
        {activeTab === 'settings' && (
          <div className="card p-6 animate-slide-up space-y-6">
            
            {/* Accessibility Section */}
            <div>
              <h3 className="font-bold text-sm mb-4 flex items-center gap-1.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                <Accessibility size={16} className="text-blue-500" /> Inclusive Settings
              </h3>
              <div className="space-y-4">
                
                {/* Contrast check */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-xs text-white block mb-0.5">High Contrast</span>
                    <span className="text-[10px]" style={{ color: 'var(--foreground-muted)' }}>Increases readability across element edges</span>
                  </div>
                  <button
                    onClick={() => setHighContrast(!highContrast)}
                    className={`w-10 h-6 rounded-full p-1 transition-colors duration-200 focus:outline-none ${highContrast ? 'bg-blue-600' : 'bg-zinc-700'}`}
                  >
                    <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${highContrast ? 'translate-x-4' : 'translate-x-0'}`} />
                  </button>
                </div>

                {/* Text Scale check */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-xs text-white block mb-0.5">Large Typography Scale</span>
                    <span className="text-[10px]" style={{ color: 'var(--foreground-muted)' }}>Scales fonts globally for vision assist</span>
                  </div>
                  <button
                    onClick={() => setTextLarge(!textLarge)}
                    className={`w-10 h-6 rounded-full p-1 transition-colors duration-200 focus:outline-none ${textLarge ? 'bg-blue-600' : 'bg-zinc-700'}`}
                  >
                    <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${textLarge ? 'translate-x-4' : 'translate-x-0'}`} />
                  </button>
                </div>

              </div>
            </div>

            <div className="h-px bg-white/5" />

            {/* Privacy Section */}
            <div>
              <h3 className="font-bold text-sm mb-4 flex items-center gap-1.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                <Shield size={16} className="text-blue-500" /> Privacy &amp; Security
              </h3>
              <div className="flex justify-between items-center text-xs">
                <div>
                  <span className="font-semibold text-white block mb-0.5">Live Location Share</span>
                  <span className="text-[10px]" style={{ color: 'var(--foreground-muted)' }}>Designated contacts can see live map progress</span>
                </div>
                <button
                  className="w-10 h-6 rounded-full p-1 bg-blue-600 focus:outline-none"
                >
                  <div className="bg-white w-4 h-4 rounded-full shadow-md translate-x-4" />
                </button>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
