import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2 } from 'lucide-react';
import { cn, formatDuration } from '@/lib/utils';

const demoTranscript = [
  { role: 'agent', text: "Thanks for calling Bella Fiamma, this is VOZ AI, how can I help?", at: 0 },
  { role: 'customer', text: "Hey, can I get a large pepperoni pizza and truffle fries?", at: 3 },
  { role: 'agent', text: "Absolutely — pepperoni pizza and truffle fries. Want to add a beverage for $2?", at: 8 },
  { role: 'customer', text: "Sure, add a San Pellegrino. No onions on the pizza please.", at: 13 },
  { role: 'agent', text: "Got it — no onions, extra sauce on the side. Total is $27.00, ready in 20 minutes.", at: 19 },
  { role: 'customer', text: "Perfect, thank you!", at: 25 },
];

const DURATION = 28;

function buildBars(count = 90) {
  let seed = 42;
  const bars = [];
  for (let i = 0; i < count; i++) {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    bars.push(0.15 + ((seed % 100) / 100) * 0.85);
  }
  return bars;
}

export default function AudioPlayerWidget() {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const bars = useRef(buildBars()).current;
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = p + 0.25;
        if (next >= DURATION) {
          setPlaying(false);
          return 0;
        }
        return next;
      });
    }, 250);
    return () => clearInterval(interval);
  }, [playing]);

  const activeLineIdx = demoTranscript.reduce(
    (acc, line, idx) => (progress >= line.at ? idx : acc),
    0
  );

  useEffect(() => {
    const el = scrollRef.current?.children?.[activeLineIdx];
    el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [activeLineIdx]);

  const progressRatio = progress / DURATION;

  return (
    <div className="overflow-hidden rounded-3xl border border-white/60 bg-white/70 shadow-xl shadow-slate-900/10 backdrop-blur-xl">
      <div className="flex items-center gap-3 border-b border-border p-4">
        <button
          onClick={() => setPlaying((p) => !p)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-glow"
        >
          {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 translate-x-0.5" />}
        </button>

        <div className="flex-1">
          <div className="flex h-10 items-end gap-[2px]">
            {bars.map((h, i) => {
              const ratio = i / bars.length;
              const isPlayed = ratio <= progressRatio;
              return (
                <span
                  key={i}
                  className={cn('w-full rounded-full transition-colors', isPlayed ? 'bg-accent' : 'bg-slate-200')}
                  style={{ height: `${h * 100}%` }}
                />
              );
            })}
          </div>
          <div className="mt-1 flex justify-between font-mono text-[10px] text-muted-foreground">
            <span>{formatDuration(progress)}</span>
            <span>{formatDuration(DURATION)}</span>
          </div>
        </div>

        <Volume2 className="h-4 w-4 shrink-0 text-muted-foreground" />
      </div>

      <div ref={scrollRef} className="scrollbar-thin max-h-64 space-y-3 overflow-y-auto p-4">
        {demoTranscript.map((line, idx) => {
          const isActive = idx === activeLineIdx && playing;
          const isPast = idx < activeLineIdx || (!playing && progress === 0 && idx === 0 && false);
          return (
            <div
              key={idx}
              className={cn(
                'flex',
                line.role === 'agent' ? 'justify-start' : 'justify-end'
              )}
            >
              <div
                className={cn(
                  'max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed transition-all',
                  line.role === 'agent'
                    ? 'rounded-tl-sm border border-border bg-slate-50 text-slate-600'
                    : 'rounded-tr-sm bg-accent/10 text-slate-900',
                  isActive && 'ring-1 ring-accent/50 text-slate-900'
                )}
              >
                {line.text}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
