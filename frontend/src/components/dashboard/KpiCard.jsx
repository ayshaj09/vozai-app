import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const TONES = {
  blue: { blob: 'bg-blue-400', icon: 'bg-blue-500/15 text-blue-600', value: 'text-blue-700', hex: '#2a5fc4' },
  green: { blob: 'bg-emerald-400', icon: 'bg-emerald-500/15 text-emerald-600', value: 'text-emerald-700', hex: '#0e9166' },
  orange: { blob: 'bg-orange-400', icon: 'bg-orange-500/15 text-orange-600', value: 'text-orange-700', hex: '#eb6834' },
  pink: { blob: 'bg-fuchsia-400', icon: 'bg-fuchsia-500/15 text-fuchsia-600', value: 'text-fuchsia-700', hex: '#c026d3' },
};

function RingIcon({ Icon, percent, hex }) {
  const size = 36;
  const stroke = 3;
  const r = (size - stroke) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - Math.min(100, Math.max(0, percent)) / 100);
  return (
    <div className="relative flex h-9 w-9 items-center justify-center">
      <svg width={size} height={size} className="absolute -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(15,23,42,0.08)" strokeWidth={stroke} fill="none" />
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
      <path d={path} fill="none" stroke={hex} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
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
  ringPercent,
  ringCaption,
  sparkline,
}) {
  const hasDelta = delta !== undefined && delta !== null && !Number.isNaN(delta);
  const isPositive = delta >= 0;
  const t = TONES[tone] || TONES.blue;

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/60 bg-white/70 p-4 shadow-md shadow-slate-900/5 backdrop-blur-xl">
      {/* "Faded ball of color" -- a soft, blurred radial blob rather than a
          solid gradient fill, so the tile reads as a light glass card with a
          glow, not a saturated block. */}
      <div className={cn('pointer-events-none absolute -right-6 -top-8 h-24 w-24 rounded-full opacity-40 blur-2xl', t.blob)} aria-hidden />

      <div className="relative flex items-center justify-between">
        <span className="text-[11px] font-medium uppercase tracking-wide text-slate-500">{label}</span>
        {ringPercent !== undefined ? (
          <RingIcon Icon={Icon} percent={ringPercent} hex={t.hex} />
        ) : (
          <div className={cn('flex h-7 w-7 items-center justify-center rounded-full', t.icon)}>
            <Icon className="h-3.5 w-3.5" />
          </div>
        )}
      </div>
      <p className={cn('relative mt-2 text-xl font-semibold', t.value)}>{value}</p>
      {ringCaption && <p className="relative mt-0.5 text-[11px] text-slate-500">{ringCaption}</p>}
      {/* No fabricated "vs last week" number when the caller doesn't pass
          one -- e.g. a real restaurant with too little history yet for a
          meaningful week-over-week comparison. */}
      {hasDelta && (
        <div className="relative mt-1.5 flex items-center gap-1 text-xs">
          <span
            className={cn(
              'flex items-center gap-0.5 font-medium',
              isPositive ? 'text-emerald-600' : 'text-rose-500'
            )}
          >
            {isPositive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
            {Math.abs(delta)}%
          </span>
          <span className="text-slate-400">{deltaLabel}</span>
        </div>
      )}
      {sparkline && sparkline.length > 1 && (
        <div className="relative mt-auto pt-2">
          <Sparkline points={sparkline} hex={t.hex} />
        </div>
      )}
    </div>
  );
}
