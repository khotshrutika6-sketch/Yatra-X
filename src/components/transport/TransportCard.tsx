import React, { useState } from 'react';
import {
  Train, Bus, Car, Wifi, Plug, Bath, Accessibility,
  Star, Clock, Users, Leaf, Shield, ChevronDown, ChevronUp,
  ArrowRight, MapPin, Zap,
} from 'lucide-react';
import type { JourneyOption } from '../../data/journeys';

interface TransportCardProps {
  journey: JourneyOption;
  isSelected?: boolean;
  onSelect?: () => void;
  onDetails?: () => void;
  onTrack?: () => void;
  index?: number;
}

const MODE_ICONS = {
  train: Train,
  bus: Bus,
  cab: Car,
  metro: Zap,
};

const TAG_STYLES: Record<string, { bg: string; text: string }> = {
  blue: { bg: 'rgba(37,99,235,0.12)', text: '#3B82F6' },
  cyan: { bg: 'rgba(34,211,238,0.12)', text: '#22D3EE' },
  green: { bg: 'rgba(16,185,129,0.12)', text: '#10B981' },
  amber: { bg: 'rgba(245,158,11,0.12)', text: '#F59E0B' },
  purple: { bg: 'rgba(139,92,246,0.12)', text: '#8B5CF6' },
};

function ScoreBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs" style={{ color: 'var(--foreground-muted)' }}>{label}</span>
        <span className="text-xs font-semibold" style={{ color }}>{value}%</span>
      </div>
      <div className="score-bar">
        <div
          className="score-bar-fill"
          style={{ width: `${value}%`, background: color }}
        />
      </div>
    </div>
  );
}

export default function TransportCard({
  journey,
  isSelected,
  onSelect,
  onDetails,
  onTrack,
  index = 0,
}: TransportCardProps) {
  const [expanded, setExpanded] = useState(false);
  const Icon = MODE_ICONS[journey.type];
  const tagStyle = TAG_STYLES[journey.tagColor] || TAG_STYLES.blue;

  return (
    <div
      className="card-glow p-5 cursor-pointer transition-all duration-300 animate-slide-up"
      style={{
        animationDelay: `${index * 80}ms`,
        border: isSelected ? `2px solid ${journey.color}` : '1px solid var(--card-border)',
        boxShadow: isSelected
          ? `0 0 0 1px ${journey.color}30, var(--shadow-md)`
          : undefined,
      }}
      onClick={onSelect}
    >
      {/* ── Header ── */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          {/* Mode icon */}
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-md"
            style={{ background: `${journey.color}18`, border: `1px solid ${journey.color}30` }}
          >
            <Icon size={20} style={{ color: journey.color }} />
          </div>

          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-sm" style={{ color: 'var(--foreground)', fontFamily: "'Space Grotesk', sans-serif" }}>
                {journey.name}
              </span>
              {/* Tag */}
              <span
                className="badge text-[10px] px-2 py-0.5"
                style={{ background: tagStyle.bg, color: tagStyle.text }}
              >
                {journey.tag === 'AI Recommended' && '✦ '}
                {journey.tag}
              </span>
            </div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-xs" style={{ color: 'var(--foreground-muted)' }}>{journey.operator}</span>
              <span className="text-xs" style={{ color: 'var(--border)' }}>·</span>
              <Star size={10} style={{ color: '#F59E0B' }} />
              <span className="text-xs font-medium" style={{ color: 'var(--foreground-muted)' }}>
                {journey.rating} ({(journey.ratingCount / 1000).toFixed(1)}k)
              </span>
            </div>
          </div>
        </div>

        {/* Price */}
        <div className="text-right shrink-0">
          <div className="text-2xl font-bold" style={{ color: 'var(--foreground)', fontFamily: "'Space Grotesk', sans-serif" }}>
            ₹{journey.price.toLocaleString()}
          </div>
          <div className="text-[11px]" style={{ color: 'var(--foreground-muted)' }}>per person</div>
        </div>
      </div>

      {/* ── Journey Time ── */}
      <div className="flex items-center gap-3 mb-4 p-3 rounded-xl" style={{ background: 'var(--muted)' }}>
        <div className="text-center">
          <div className="font-bold text-sm" style={{ color: 'var(--foreground)' }}>{journey.departs}</div>
          <div className="text-[10px]" style={{ color: 'var(--foreground-muted)' }}>Departure</div>
        </div>
        <div className="flex-1 flex flex-col items-center gap-1">
          <div className="text-xs font-medium" style={{ color: 'var(--foreground-muted)' }}>
            <Clock size={10} className="inline mr-1" />
            {journey.duration}
          </div>
          <div className="w-full relative flex items-center">
            <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
            <div
              className="w-1.5 h-1.5 rounded-full mx-1"
              style={{ background: journey.color }}
            />
            <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
          </div>
          <span className="badge text-[9px]" style={{ background: `${journey.color}15`, color: journey.color }}>
            {journey.onTime}% on-time
          </span>
        </div>
        <div className="text-center">
          <div className="font-bold text-sm" style={{ color: 'var(--foreground)' }}>{journey.arrival}</div>
          <div className="text-[10px]" style={{ color: 'var(--foreground-muted)' }}>Arrival</div>
        </div>
      </div>

      {/* ── Key Stats Row ── */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        {[
          { icon: <Users size={12} />, label: journey.crowd, sub: 'Crowd' },
          { icon: <Leaf size={12} />, label: `${journey.co2} kg`, sub: 'CO₂' },
          { icon: <Shield size={12} />, label: `${journey.safetyScore}%`, sub: 'Safety' },
          { icon: <MapPin size={12} />, label: journey.seats, sub: 'Seats' },
        ].map((s, i) => (
          <div
            key={i}
            className="rounded-xl p-2 text-center"
            style={{ background: 'var(--muted)' }}
          >
            <div className="flex justify-center mb-0.5" style={{ color: 'var(--foreground-muted)' }}>{s.icon}</div>
            <div className="text-[10px] font-semibold leading-tight truncate" style={{ color: 'var(--foreground)' }}>{s.label}</div>
            <div className="text-[9px]" style={{ color: 'var(--foreground-muted)' }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* ── Amenities ── */}
      <div className="flex items-center gap-2 mb-4 flex-wrap">
        {journey.wifi && (
          <span className="flex items-center gap-1 badge badge-blue text-[10px]">
            <Wifi size={9} /> WiFi
          </span>
        )}
        {journey.charging && (
          <span className="flex items-center gap-1 badge badge-cyan text-[10px]">
            <Plug size={9} /> Charging
          </span>
        )}
        {journey.toilet && (
          <span className="flex items-center gap-1 badge text-[10px]" style={{ background: 'rgba(107,114,128,0.12)', color: 'var(--foreground-muted)' }}>
            <Bath size={9} /> Toilet
          </span>
        )}
        {journey.accessibility && (
          <span className="flex items-center gap-1 badge badge-purple text-[10px]">
            <Accessibility size={9} /> Accessible
          </span>
        )}
      </div>

      {/* ── Expanded Detail ── */}
      {expanded && (
        <div className="mb-4 pt-4 border-t space-y-3" style={{ borderColor: 'var(--border)' }}>
          <div className="space-y-3">
            <ScoreBar label="Comfort" value={journey.comfort} color="#3B82F6" />
            <ScoreBar label="Safety" value={journey.safety} color="#10B981" />
            <ScoreBar label="Eco Score" value={journey.eco} color="#22D3EE" />
            <ScoreBar label="Seat Availability" value={journey.seatsProb} color="#8B5CF6" />
          </div>
          <div className="text-xs rounded-xl p-3 mt-3" style={{ background: 'var(--muted)', color: 'var(--foreground-muted)' }}>
            <span className="font-medium" style={{ color: 'var(--foreground)' }}>AI Delay Forecast: </span>
            {journey.delayProb}
          </div>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {journey.features.map((f, i) => (
              <span key={i} className="badge text-[10px]" style={{ background: 'var(--muted)', color: 'var(--foreground-muted)' }}>
                {f}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* ── Actions ── */}
      <div className="flex items-center gap-2">
        <button
          onClick={e => { e.stopPropagation(); onDetails?.(); }}
          className="flex-1 btn-primary text-sm py-2.5 justify-center"
        >
          View Details
          <ArrowRight size={14} />
        </button>
        <button
          onClick={e => { e.stopPropagation(); onTrack?.(); }}
          className="btn-secondary text-sm py-2.5 px-4"
        >
          Track
        </button>
        <button
          onClick={e => { e.stopPropagation(); setExpanded(!expanded); }}
          className="w-10 h-10 rounded-xl flex items-center justify-center transition-all"
          style={{ background: 'var(--muted)', color: 'var(--foreground-muted)', border: '1px solid var(--border)' }}
          aria-label={expanded ? 'Collapse' : 'Expand'}
        >
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>
    </div>
  );
}
