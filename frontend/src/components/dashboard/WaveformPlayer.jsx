import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause } from 'lucide-react';
import { cn, formatDuration } from '@/lib/utils';

const SPEEDS = [1, 1.25, 1.5];

// Deterministic pseudo-random bar heights so the waveform looks the same on every render.
function buildBars(seedText, count = 64) {
  let seed = 0;
  for (let i = 0; i < seedText.length; i++) seed = (seed * 31 + seedText.charCodeAt(i)) % 9973;
  const bars = [];
  for (let i = 0; i < count; i++) {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    bars.push(0.15 + (seed % 100) / 100 * 0.85);
  }
  return bars;
}

export default function WaveformPlayer({ durationSeconds, seed }) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0); // seconds
  const [speed, setSpeed] = useState(1);
  const bars = useRef(buildBars(seed)).current;
  const intervalRef = useRef(null);

  useEffect(() => {
    if (playing) {
      intervalRef.current = setInterval(() => {
        setProgress((p) => {
          const next = p + 0.25 * speed;
          if (next >= durationSeconds) {
            setPlaying(false);
            return durationSeconds;
          }
          return next;
        });
      }, 250);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [playing, speed, durationSeconds]);

  const progressRatio = durationSeconds ? progress / durationSeconds : 0;

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    setProgress(Math.max(0, Math.min(1, ratio)) * durationSeconds);
  };

  return (
    <div className="rounded-2xl border border-border bg-white p-4">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setPlaying((p) => !p)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-glow"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" />}
        </button>

        <div className="flex-1 cursor-pointer" onClick={handleSeek}>
          <div className="flex h-9 items-end gap-[2px]">
            {bars.map((h, i) => {
              const barRatio = i / bars.length;
              const isPlayed = barRatio <= progressRatio;
              return (
                <span
                  key={i}
                  className={cn(
                    'w-full rounded-full transition-colors',
                    isPlayed ? 'bg-accent' : 'bg-slate-200',
                    playing && isPlayed && barRatio > progressRatio - 0.02 && 'animate-wave'
                  )}
                  style={{ height: `${h * 100}%` }}
                />
              );
            })}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1 rounded-full border border-border bg-cream p-0.5">
          {SPEEDS.map((s) => (
            <button
              key={s}
              onClick={() => setSpeed(s)}
              className={cn(
                'rounded-full px-2 py-1 text-[11px] font-medium transition-colors',
                speed === s ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:text-neutral-900'
              )}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-muted-foreground">
        <span>{formatDuration(progress)}</span>
        <span>{formatDuration(durationSeconds)}</span>
      </div>
    </div>
  );
}
