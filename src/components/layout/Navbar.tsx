import React, { useState, useEffect } from 'react';
import {
  Train, Search, LayoutDashboard, GitCompare, MapPin,
  Mic, Bell, User, Menu, X, Sun, Moon, Globe, ChevronDown,
  Zap, Shield,
} from 'lucide-react';

export type Page =
  | 'landing' | 'dashboard' | 'search' | 'compare'
  | 'details' | 'tracking' | 'assistant' | 'notifications'
  | 'profile' | 'auth' | 'admin';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  darkMode: boolean;
  onToggleDark: () => void;
  notifCount?: number;
}

const NAV_ITEMS: { id: Page; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={14} /> },
  { id: 'search', label: 'Search', icon: <Search size={14} /> },
  { id: 'compare', label: 'Compare Routes', icon: <GitCompare size={14} /> },
  { id: 'tracking', label: 'Live Track', icon: <MapPin size={14} /> },
  { id: 'assistant', label: 'AI Assistant', icon: <Mic size={14} /> },
  { id: 'notifications', label: 'Alerts', icon: <Bell size={14} /> },
  { id: 'admin', label: 'Admin Portal', icon: <Shield size={14} /> },
];

const LANDING_NAV_ITEMS = [
  { id: 'features', label: 'Features', isAnchor: true },
  { id: 'how-it-works', label: 'How It Works', isAnchor: true },
  { id: 'safety', label: 'Safety', isAnchor: true },
  { id: 'assistant', label: 'AI Assistant', isAnchor: false, targetPage: 'assistant' as Page },
  { id: 'about', label: 'About', isAnchor: true },
];

export default function Navbar({
  currentPage,
  onNavigate,
  darkMode,
  onToggleDark,
  notifCount = 2,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState('EN');

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const isLanding = currentPage === 'landing';

  const handleNavClick = (item: { id: string; label: string; isAnchor?: boolean; targetPage?: Page }) => {
    if (item.isAnchor) {
      const element = document.getElementById(item.id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (item.targetPage) {
      onNavigate(item.targetPage);
    }
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 animate-slide-down"
        style={{
          background: scrolled || !isLanding
            ? 'rgba(6, 14, 31, 0.75)'
            : 'rgba(6, 14, 31, 0.05)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: scrolled || !isLanding 
            ? '1px solid rgba(255, 255, 255, 0.08)' 
            : '1px solid rgba(255, 255, 255, 0.02)',
          boxShadow: scrolled || !isLanding 
            ? '0 8px 30px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)' 
            : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">

          {/* ── Logo ─────────────────────────────────────────── */}
          <button
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-2 shrink-0 group"
          >
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110"
              style={{
                background: 'linear-gradient(135deg, #2563EB, #22D3EE)',
                boxShadow: '0 4px 16px rgba(37,99,235,0.35)',
              }}
            >
              <Train size={14} className="text-white" />
            </div>
            <span
              className="font-bold text-lg tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--foreground)' }}
            >
              Yatra<span style={{ color: 'var(--accent)' }}>X</span>
            </span>
          </button>

          {/* ── Desktop Nav ───────────────────────────────────── */}
          <div className="hidden lg:flex items-center gap-1">
            {isLanding ? (
              LANDING_NAV_ITEMS.map(item => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item)}
                  className="nav-link-custom"
                >
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              ))
            ) : (
              NAV_ITEMS.map(item => (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`nav-link-custom ${currentPage === item.id ? 'active' : ''}`}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              ))
            )}
          </div>

          {/* ── Right Actions ─────────────────────────────────── */}
          <div className="flex items-center gap-2">
            {/* Language */}
            <div className="hidden md:block relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="btn-ghost flex items-center gap-1.5 text-sm px-2.5 py-1.5 rounded-lg"
                style={{ color: 'var(--foreground-muted)' }}
              >
                <Globe size={15} />
                <span>{lang}</span>
                <ChevronDown size={12} />
              </button>
              {langOpen && (
                <div
                  className="absolute right-0 mt-2 w-32 rounded-xl overflow-hidden shadow-xl"
                  style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
                >
                  {['EN', 'HI', 'MR'].map(l => (
                    <button
                      key={l}
                      onClick={() => { setLang(l); setLangOpen(false); }}
                      className="w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-muted"
                      style={{ color: l === lang ? 'var(--primary)' : 'var(--foreground)', fontWeight: l === lang ? '600' : '400' }}
                    >
                      {l === 'EN' ? '🇬🇧 English' : l === 'HI' ? '🇮🇳 हिंदी' : '🇮🇳 मराठी'}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Dark mode toggle */}
            <button
              onClick={onToggleDark}
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
              style={{
                background: 'var(--muted)',
                color: 'var(--foreground-muted)',
                border: '1px solid var(--border)',
              }}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* Notifications */}
            {!isLanding && (
              <button
                onClick={() => onNavigate('notifications')}
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110 relative"
                style={{
                  background: 'var(--muted)',
                  color: 'var(--foreground-muted)',
                  border: '1px solid var(--border)',
                }}
                aria-label="Notifications"
              >
                <Bell size={14} />
                {notifCount > 0 && (
                  <span
                    className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center text-white animate-pulse"
                    style={{ background: 'var(--primary)' }}
                  >
                    {notifCount}
                  </span>
                )}
              </button>
            )}

            {/* Profile */}
            {!isLanding && (
              <button
                onClick={() => onNavigate('profile')}
                className="hidden md:flex w-9 h-9 rounded-xl items-center justify-center transition-all duration-200 hover:scale-110"
                style={{
                  background: 'linear-gradient(135deg, #2563EB, #22D3EE)',
                  boxShadow: '0 2px 8px rgba(37,99,235,0.3)',
                }}
                aria-label="Profile"
              >
                <User size={14} className="text-white" />
              </button>
            )}

            {/* Auth button */}
            {isLanding && (
              <button
                onClick={() => onNavigate('auth')}
                className="btn-primary text-xs px-3 py-1.5 flex items-center gap-1 hover:scale-105 hover:shadow-[0_0_15px_rgba(37,99,235,0.4)] transition-all duration-300 animate-fade-in"
                style={{
                  background: 'linear-gradient(135deg, #2563EB, #22D3EE)',
                  boxShadow: '0 2px 10px rgba(37,99,235,0.2)',
                  border: 'none'
                }}
              >
                <Zap size={12} className="text-cyan-300 animate-pulse" />
                <span>Get Started</span>
              </button>
            )}

            {/* Mobile menu */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200"
              style={{ background: 'var(--muted)', color: 'var(--foreground-muted)', border: '1px solid var(--border)' }}
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {/* ── Mobile Menu ───────────────────────────────────────── */}
        {mobileOpen && (
          <div
            className="lg:hidden border-t"
            style={{ 
              background: 'rgba(6, 14, 31, 0.95)', 
              borderColor: 'rgba(255, 255, 255, 0.08)', 
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)'
            }}
          >
            <div className="px-4 py-3 space-y-1">
              {isLanding ? (
                LANDING_NAV_ITEMS.map(item => (
                  <button
                    key={item.id}
                    onClick={() => { handleNavClick(item); setMobileOpen(false); }}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm font-medium transition-all hover:bg-white/[0.04]"
                    style={{ color: 'var(--foreground)' }}
                  >
                    <span className="text-cyan-400">✦</span>
                    {item.label}
                  </button>
                ))
              ) : (
                NAV_ITEMS.map(item => (
                  <button
                    key={item.id}
                    onClick={() => { onNavigate(item.id); setMobileOpen(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm font-medium transition-all ${
                      currentPage === item.id ? 'bg-blue-500/10' : 'hover:bg-muted'
                    }`}
                    style={{ color: currentPage === item.id ? 'var(--primary)' : 'var(--foreground)' }}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                ))
              )}
              {isLanding && (
                <div className="pt-2 pb-1 flex items-center gap-3">
                  <button
                    onClick={() => { onNavigate('auth'); setMobileOpen(false); }}
                    className="flex-1 btn-primary text-sm py-2.5 justify-center flex items-center gap-1.5"
                  >
                    <Zap size={14} />
                    Get Started
                  </button>
                </div>
              )}
              {!isLanding && (
                <div className="pt-2 pb-1 flex items-center gap-3">
                  <button
                    onClick={() => { onNavigate('auth'); setMobileOpen(false); }}
                    className="flex-1 btn-primary text-sm py-2.5 justify-center"
                  >
                    Get Started
                  </button>
                  <button
                    onClick={() => { onNavigate('profile'); setMobileOpen(false); }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center animate-bounce-subtle"
                    style={{ background: 'linear-gradient(135deg, #2563EB, #22D3EE)' }}
                  >
                    <User size={14} className="text-white" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Click away for dropdowns */}
      {langOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setLangOpen(false)} />
      )}
    </>
  );
}
