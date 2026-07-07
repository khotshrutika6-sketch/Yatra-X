import React, { useState } from 'react';
import { CreditCard, CheckCircle, ShieldCheck, ArrowRight } from 'lucide-react';
import type { Page } from '../components/layout/Navbar';

interface NotificationsPageProps {
  onNavigate: (page: Page) => void;
  selectedSeat: string;
}

export default function NotificationsPage({ onNavigate, selectedSeat }: NotificationsPageProps) {
  const [paymentStep, setPaymentStep] = useState<'pay' | 'success' | 'ticket'>('pay');
  const [upiSelected, setUpiSelected] = useState('gpay');
  const [loading, setLoading] = useState(false);

  const handlePay = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setPaymentStep('success');
      setTimeout(() => {
        setPaymentStep('ticket');
      }, 1500);
    }, 1200);
  };

  return (
    <div className="pt-20 pb-12 min-h-screen flex items-center justify-center" style={{ background: 'var(--background)' }}>
      <div className="max-w-md w-full px-4 pt-4">

        {paymentStep === 'pay' && (
          <div
            className="rounded-3xl p-6 sm:p-8 space-y-6"
            style={{ background: 'var(--card)', border: '1px solid var(--card-border)', boxShadow: 'var(--shadow-xl)' }}
          >
            <div className="text-center space-y-1">
              <h2 className="text-xl font-black text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                UPI Instant Checkout
              </h2>
              <p className="text-xs text-white/50">Pay securely using any UPI app</p>
            </div>

            {/* Trip summary */}
            <div className="bg-white/5 rounded-2xl p-4 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-white/40">Route:</span>
                <span className="font-bold text-white">Sangli → SGU</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Seat:</span>
                <span className="font-bold text-cyan-400">{selectedSeat || '12A'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Fare Amount:</span>
                <span className="font-bold text-white">₹35</span>
              </div>
            </div>

            {/* UPI Options */}
            <div className="space-y-2.5">
              {[
                { id: 'gpay', label: 'Google Pay', icon: '⚡' },
                { id: 'phonepe', label: 'PhonePe', icon: '📱' },
                { id: 'paytm', label: 'Paytm', icon: '💼' }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setUpiSelected(opt.id)}
                  className={`w-full p-4 rounded-xl flex items-center justify-between text-xs font-semibold transition-all border ${
                    upiSelected === opt.id ? 'bg-blue-600/10 border-blue-600 text-white' : 'bg-white/5 border-transparent text-white/60 hover:bg-white/10'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-sm">{opt.icon}</span>
                    {opt.label}
                  </span>
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${upiSelected === opt.id ? 'border-blue-600' : 'border-white/20'}`}>
                    {upiSelected === opt.id && <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />}
                  </div>
                </button>
              ))}
            </div>

            {/* Pay Button */}
            <button
              onClick={handlePay}
              disabled={loading}
              className="w-full btn-primary py-4 rounded-2xl justify-center font-bold text-sm flex items-center gap-2"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Processing UPI Payment...
                </>
              ) : (
                <>
                  <CreditCard size={16} />
                  Pay ₹35
                </>
              )}
            </button>
          </div>
        )}

        {paymentStep === 'success' && (
          <div className="text-center space-y-4 p-8 card max-w-sm mx-auto">
            <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto text-green-400 animate-glow">
              <CheckCircle size={32} />
            </div>
            <h2 className="text-xl font-black text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Payment Successful
            </h2>
            <p className="text-xs text-white/50">Your seat reservation is confirmed.</p>
          </div>
        )}

        {paymentStep === 'ticket' && (
          <div
            className="rounded-3xl p-6 sm:p-8 space-y-6 relative overflow-hidden"
            style={{ 
              background: 'linear-gradient(145deg, #0B1830 0%, #0F2351 100%)', 
              border: '1px solid rgba(37,99,235,0.25)', 
              boxShadow: '0 24px 64px rgba(0,0,0,0.6)' 
            }}
          >
            {/* Ticket header */}
            <div className="text-center space-y-1">
              <span className="badge badge-blue">YATRAX DIGITAL PASS</span>
              <h2 className="text-lg font-black text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Your Ticket
              </h2>
            </div>

            {/* QR Code Container */}
            <div className="bg-white p-4 rounded-2xl w-48 h-48 mx-auto flex items-center justify-center shadow-lg">
              {/* Simulated QR Code via SVG */}
              <svg className="w-40 h-40" viewBox="0 0 100 100">
                <rect x="5" y="5" width="20" height="20" fill="black" />
                <rect x="9" y="9" width="12" height="12" fill="white" />
                <rect x="75" y="5" width="20" height="20" fill="black" />
                <rect x="79" y="9" width="12" height="12" fill="white" />
                <rect x="5" y="75" width="20" height="20" fill="black" />
                <rect x="9" y="79" width="12" height="12" fill="white" />
                
                {/* Random blocks for code mapping */}
                <rect x="35" y="10" width="8" height="8" fill="black" />
                <rect x="50" y="20" width="15" height="5" fill="black" />
                <rect x="30" y="35" width="5" height="15" fill="black" />
                <rect x="45" y="45" width="20" height="20" fill="black" />
                <rect x="15" y="55" width="10" height="8" fill="black" />
                <rect x="70" y="40" width="12" height="12" fill="black" />
                <rect x="40" y="75" width="18" height="8" fill="black" />
                <rect x="65" y="75" width="10" height="15" fill="black" />
              </svg>
            </div>

            {/* QR Metadata Details */}
            <div className="bg-white/5 rounded-2xl p-5 space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-white/40">Passenger:</span>
                <span className="font-bold text-white">Shrutika Khot</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Route:</span>
                <span className="font-semibold text-white">Sangli → SGU</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Bus Info:</span>
                <span className="font-medium text-white">Kolhapur → Pune</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Seat:</span>
                <span className="font-bold text-cyan-400">{selectedSeat || '12A'}</span>
              </div>
            </div>

            {/* Board / Track Action */}
            <button
              onClick={() => onNavigate('tracking')}
              className="w-full btn-primary py-3.5 rounded-2xl justify-center font-bold text-xs flex items-center gap-1.5"
            >
              Track Live Journey
              <ArrowRight size={14} />
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
