import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const TONES = {
  blue: { icon: 'bg-blue-500/15 text-blue-600', value: 'text-blue-700', hex: '#2a5fc4' },
  green: { icon: 'bg-emerald-500/15 text-emerald-600', value: 'text-emerald-700', hex: '#0e9166' },
  orange: { icon: 'bg-orange-500/15 text-orange-600', value: 'text-orange-700', hex: '#eb6834' },
};

const CARD_STYLES = {
  white: 'bg-white border border-border text-neutral-900',
  black: 'bg-neutral-900 border border-neutral-900 text-white',
  yellow: 'bg-highlight border border-highlight text-neutral-900',
};

function RingIcon({ Icon, percent, hex, onDark }) {
  const size = 36;
  const stroke = 3;
  const r = (size - stroke) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - Math.min(100, Math.max(0, percent)) / 100);
  return (
    <div className="relative flex h-9 w-9 items-center justify-center">
      <svg width={size} height={size} className="absolute -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={onDark ? 'rgba(255,255,255,0.15)' : 'rgba(15,23,42,0.08)'}
          strokeWidth={stroke}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={hex}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <Icon className="h-3.5 w-3.5" style={{ color: hex }} />
    </div>
  );
}

function Sparkline({ points, hex }) {
  const max = Math.max(1, ...points);
  const w = 100;
  const h = 20;
  const step = w / Math.max(1, points.length - 1);
  const path = points
    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${(i * step).toFixed(1)} ${(h - (v / max) * h).toFixed(1)}`)
    .join(' ');
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="h-5 w-full">
      <path d={path} fill="none" stroke={hex} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
    </svg>
  );
}

export default function KpiCard({
  icon: Icon,
  label,
  value,
  delta,
  deltaLabel = 'vs last week',
  tone = 'blue',
  card = 'white',
  ringPercent,
  ringCaption,
  sparkline,
}) {
  const hasDelta = delta !== undefined && delta !== null && !Number.isNaN(delta);
  const isPositive = delta >= 0;
  const t = TONES[tone] || TONES.blue;
  const onDark = card === 'black';
  const labelClass = onDark ? 'text-white/50' : card === 'yellow' ? 'text-neutral-900/60' : 'text-neutral-500';
  const valueClass = onDark ? 'text-white' : card === 'yellow' ? 'text-neutral-900' : t.value;
  const iconBadge = onDark
    ? 'bg-white/10 text-white'
    : card === 'yellow'
    ? 'bg-black/10 text-neutral-900'
    : t.icon;

  return (
    <div className={cn('relative flex h-full flex-col overflow-hidden rounded-2xl p-4 shadow-sm', CARD_STYLES[card])}>
      <div className="relative flex items-center justify-between">
        <span className={cn('text-[11px] font-semibold uppercase tracking-wide', labelClass)}>{label}</span>
        {ringPercent !== undefined ? (
          <RingIcon Icon={Icon} percent={ringPercent} hex={t.hex} onDark={onDark} />
        ) : (
          <div className={cn('flex h-7 w-7 items-center justify-center rounded-full', iconBadge)}>
            <Icon className="h-3.5 w-3.5" />
          </div>
        )}
      </div>
      <p className={cn('relative mt-2 text-xl font-bold', valueClass)}>{value}</p>
      {ringCaption && <p className={cn('relative mt-0.5 text-[11px]', labelClass)}>{ringCaption}</p>}
      {/* No fabricated "vs last week" number when the caller doesn't pass
          one -- e.g. a real restaurant with too little history yet for a
          meaningful week-over-week comparison. */}
      {hasDelta && (
        <div className="relative mt-1.5 flex items-center gap-1 text-xs">
          <span
            className={cn(
              'flex items-center gap-0.5 font-medium',
              isPositive ? 'text-emerald-500' : 'text-rose-500'
            )}
          >
            {isPositive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
            {Math.abs(delta)}%
          </span>
          <span className={labelClass}>{deltaLabel}</span>
        </div>
      )}
      {sparkline && sparkline.length > 1 && (
        <div className="relative mt-auto pt-2">
          <Sparkline points={sparkline} hex={onDark ? '#FFC629' : t.hex} />
        </div>
      )}
    </div>
  );
}
