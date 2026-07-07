import React, { useState } from 'react';
import { Mic, Send, Trash2, ArrowRight, Sparkles, AlertCircle, Languages } from 'lucide-react';
import type { Page } from '../components/layout/Navbar';
import { VOICE_COMMANDS } from '../data/journeys';

interface AssistantPageProps {
  onNavigate: (page: Page) => void;
}

export default function AssistantPage({ onNavigate }: AssistantPageProps) {
  const [lang, setLang] = useState<'EN' | 'HI' | 'MR'>('EN');
  const [messages, setMessages] = useState<{ sender: 'user' | 'ai'; text: string }[]>([
    { sender: 'ai', text: 'Namaste! I am your YatraX AI mobility assistant. Ask me anything about routes, safety, or operators in English, हिंदी, or मराठी.' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [voiceActive, setVoiceActive] = useState(false);
  const [voiceText, setVoiceText] = useState('Listening...');

  const filteredCommands = VOICE_COMMANDS.filter(cmd => cmd.lang === lang);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { sender: 'user', text }]);
    setInputVal('');

    // Simulated AI thinking
    setTimeout(() => {
      // Find matching preset reply or generate default
      const matched = VOICE_COMMANDS.find(cmd => cmd.text.toLowerCase().includes(text.toLowerCase()) || text.toLowerCase().includes(cmd.text.toLowerCase()));
      const reply = matched ? matched.response : `I found 3 transport options for your route. Trains show high reliability today. Would you like to compare fares?`;
      setMessages(prev => [...prev, { sender: 'ai', text: reply }]);
    }, 1200);
  };

  const handlePresetClick = (text: string, response: string) => {
    setMessages(prev => [...prev, { sender: 'user', text }]);
    setTimeout(() => {
      setMessages(prev => [...prev, { sender: 'ai', text: response }]);
    }, 1000);
  };

  const startVoiceSim = () => {
    setVoiceActive(true);
    setVoiceText('Listening for your command...');
    setTimeout(() => {
      const preset = filteredCommands[0];
      setVoiceText(`Recognized: "${preset.text}"`);
      setTimeout(() => {
        handlePresetClick(preset.text, preset.response);
        setVoiceActive(false);
      }, 1500);
    }, 2000);
  };

  return (
    <div className="pt-20 pb-12 min-h-screen" style={{ background: 'var(--background)' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center mb-8 pt-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-3" style={{ background: 'rgba(37,99,235,0.1)', color: 'var(--primary)' }}>
            <Sparkles size={12} /> AI Travel Assistant
          </div>
          <h1 className="text-3xl font-black mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Speak naturally
          </h1>
          <p className="text-sm" style={{ color: 'var(--foreground-muted)' }}>
            Let the YatraX copilot plan, compare, and check options for you.
          </p>
        </div>

        {/* Assistant Main Layout Grid */}
        <div className="grid md:grid-cols-3 gap-6">

          {/* Left Column (2/3) - The Chat dialog logs */}
          <div className="md:col-span-2 flex flex-col justify-between card p-5" style={{ height: '480px' }}>
            
            {/* Scrollable messages box */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-hide">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className="max-w-[85%] px-4 py-2.5 rounded-2xl text-xs leading-relaxed"
                    style={msg.sender === 'user'
                      ? { background: 'var(--primary)', color: 'white', borderRadius: '18px 18px 3px 18px' }
                      : { background: 'var(--muted)', color: 'var(--foreground)', borderRadius: '18px 18px 18px 3px', border: '1px solid var(--border)' }
                    }
                  >
                    {msg.sender === 'ai' && (
                      <span className="text-[10px] font-black block mb-1 text-blue-400">YATRAX AI</span>
                    )}
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Form footer box */}
            <form
              onSubmit={(e) => { e.preventDefault(); handleSend(inputVal); }}
              className="flex gap-2 pt-4 border-t mt-4"
              style={{ borderColor: 'var(--border)' }}
            >
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Ask route, check seats, check safety score..."
                className="input-base text-xs"
              />
              <button
                type="submit"
                className="btn-primary p-3 rounded-xl justify-center"
                aria-label="Send message"
              >
                <Send size={15} />
              </button>
            </form>

          </div>

          {/* Right Column (1/3) - Micro controls and preset options */}
          <div className="space-y-6">

            {/* Voice Activation button widget */}
            <div className="card p-5 text-center">
              <h3 className="font-bold text-xs mb-3 uppercase tracking-wider text-white/40" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Voice Copilot
              </h3>
              <div className="flex justify-center mb-4">
                <button
                  type="button"
                  onClick={startVoiceSim}
                  className="w-16 h-16 rounded-full flex items-center justify-center animate-glow relative focus:outline-none"
                  style={{ background: 'linear-gradient(135deg, #2563EB, #8B5CF6)' }}
                >
                  <Mic size={24} className="text-white" />
                  <span className="absolute inset-0 rounded-full border-2 border-blue-500 animate-pulse-ring" />
                </button>
              </div>
              <p className="text-[10px]" style={{ color: 'var(--foreground-muted)' }}>Tap mic to simulate speech queries</p>
            </div>

            {/* Presets and language filter options */}
            <div className="card p-4">
              <div className="flex items-center justify-between mb-4 border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                <span className="text-xs font-bold flex items-center gap-1">
                  <Languages size={13} className="text-blue-500" /> Language
                </span>
                <div className="flex gap-1">
                  {['EN', 'HI', 'MR'].map(l => (
                    <button
                      key={l}
                      onClick={() => setLang(l as any)}
                      className={`text-[10px] font-bold px-2 py-1 rounded transition-colors ${lang === l ? 'bg-blue-600 text-white' : 'bg-white/5 text-white/50'}`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="text-[10px] font-bold uppercase tracking-wider text-white/40 mb-2">Example Queries</div>
              <div className="space-y-2">
                {filteredCommands.map((cmd, idx) => (
                  <button
                    key={idx}
                    onClick={() => handlePresetClick(cmd.text, cmd.response)}
                    className="w-full text-left p-2.5 rounded-lg text-[10px] font-medium transition-all hover:bg-white/5"
                    style={{ background: 'var(--muted)', border: '1px solid var(--border)', color: 'var(--foreground)' }}
                  >
                    "{cmd.label}"
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Voice Overlay dialog */}
      {voiceActive && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-card max-w-sm w-full p-6 text-center">
            <div className="relative w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center mx-auto mb-4 animate-glow">
              <Mic size={24} className="text-white" />
              <span className="absolute inset-0 rounded-full border border-blue-500 animate-pulse-ring" />
            </div>
            <h3 className="font-bold text-base mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>AI Copilot Listening</h3>
            <p className="text-xs text-white/70">{voiceText}</p>
            <button
              onClick={() => setVoiceActive(false)}
              className="mt-6 btn-secondary text-xs py-2 px-4 rounded-xl"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
