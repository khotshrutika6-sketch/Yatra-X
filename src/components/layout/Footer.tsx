import React from 'react';
import { Train, Mail, Phone, MapPin, Github, Twitter, Linkedin, ArrowRight } from 'lucide-react';
import type { Page } from './Navbar';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const links = {
    Product: [
      { label: 'Dashboard', page: 'dashboard' as Page },
      { label: 'Journey Search', page: 'search' as Page },
      { label: 'Compare Routes', page: 'compare' as Page },
      { label: 'Live Tracking', page: 'tracking' as Page },
      { label: 'AI Assistant', page: 'assistant' as Page },
    ],
    Company: [
      { label: 'About YatraX', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Press Kit', href: '#' },
    ],
    Support: [
      { label: 'Help Center', href: '#' },
      { label: 'Contact Us', href: '#' },
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
    ],
  };

  return (
    <footer style={{ background: 'var(--background-2)', borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <button onClick={() => onNavigate('landing')} className="flex items-center gap-2.5 mb-4 group">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110"
                style={{ background: 'linear-gradient(135deg, #2563EB, #22D3EE)', boxShadow: '0 4px 16px rgba(37,99,235,0.3)' }}
              >
                <Train size={18} className="text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--foreground)' }}>
                Yatra<span style={{ color: 'var(--accent)' }}>X</span>
              </span>
            </button>
            <p className="text-sm leading-relaxed mb-6 max-w-xs" style={{ color: 'var(--foreground-muted)' }}>
              India's first AI-powered smart mobility platform. Discover, compare, track, and reserve transportation across all operators.
            </p>

            {/* Newsletter */}
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--foreground-muted)' }}>
                Stay Updated
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="input-base flex-1 text-sm py-2.5 px-3"
                />
                <button
                  className="btn-primary px-3 py-2.5 rounded-xl"
                  aria-label="Subscribe"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* Contact */}
            <div className="space-y-2">
              {[
                { icon: <Mail size={13} />, text: 'hello@yatrax.ai' },
                { icon: <Phone size={13} />, text: '+91 98765 43210' },
                { icon: <MapPin size={13} />, text: 'Pune, Maharashtra, India' },
              ].map((c, i) => (
                <div key={i} className="flex items-center gap-2 text-xs" style={{ color: 'var(--foreground-muted)' }}>
                  {c.icon}
                  <span>{c.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h4 className="text-sm font-semibold mb-4" style={{ color: 'var(--foreground)', fontFamily: "'Space Grotesk', sans-serif" }}>
                {section}
              </h4>
              <ul className="space-y-3">
                {items.map((item, i) => (
                  <li key={i}>
                    {'page' in item ? (
                      <button
                        onClick={() => onNavigate(item.page as Page)}
                        className="text-sm transition-colors hover:text-primary text-left"
                        style={{ color: 'var(--foreground-muted)' }}
                        onMouseEnter={e => (e.currentTarget.style.color = 'var(--primary)')}
                        onMouseLeave={e => (e.currentTarget.style.color = 'var(--foreground-muted)')}
                      >
                        {item.label}
                      </button>
                    ) : (
                      <a
                        href={item.href}
                        className="text-sm transition-colors"
                        style={{ color: 'var(--foreground-muted)' }}
                        onMouseEnter={e => (e.currentTarget.style.color = 'var(--primary)')}
                        onMouseLeave={e => (e.currentTarget.style.color = 'var(--foreground-muted)')}
                      >
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="section-divider mt-12 mb-6" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: 'var(--foreground-muted)' }}>
            © 2026 YatraX Technologies Pvt. Ltd. All rights reserved. Made with ❤️ in India.
          </p>
          <div className="flex items-center gap-3">
            {[
              { icon: <Twitter size={16} />, href: '#', label: 'Twitter' },
              { icon: <Linkedin size={16} />, href: '#', label: 'LinkedIn' },
              { icon: <Github size={16} />, href: '#', label: 'GitHub' },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                aria-label={s.label}
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                style={{
                  background: 'var(--muted)',
                  color: 'var(--foreground-muted)',
                  border: '1px solid var(--border)',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.color = 'var(--primary)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--primary)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.color = 'var(--foreground-muted)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
