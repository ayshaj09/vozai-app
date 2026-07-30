import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2 } from 'lucide-react';
import { cn, formatDuration } from '@/lib/utils';

// Agent lines play pre-rendered audio from the *real* Kokoro-82M voice
// (voice="af_heart") the production agent uses -- see tts_kokoro.py. The
// `duration` values below were measured at generation time, and drive the
// progress bar/timer precisely for these lines (no guessing). Customer
// lines use the browser's own speech synthesis with a different voice/pitch
// so the two sides of the call are easy to tell apart; their duration is a
// rough text-length estimate since we don't know it ahead of time.
const demoTranscript = [
  {
    role: 'agent',
    text: "Thanks for calling Bella Fiamma, this is VOZ AI, how can I help?",
    audio: '/demo/agent-1.wav',
    duration: 4.67,
  },
  { role: 'customer', text: "Hey, can I get a large pepperoni pizza and truffle fries?" },
  {
    role: 'agent',
    text: "Absolutely — pepperoni pizza and truffle fries. Want to add a beverage for $2?",
    audio: '/demo/agent-2.wav',
    duration: 5.85,
  },
  { role: 'customer', text: "Sure, add a San Pellegrino. No onions on the pizza please." },
  {
    role: 'agent',
    text: "Got it — no onions, extra sauce on the side. Total is $27.00, ready in 20 minutes.",
    audio: '/demo/agent-3.wav',
    duration: 6.8,
  },
  { role: 'customer', text: "Perfect, thank you!" },
];

const LINE_DURATIONS = demoTranscript.map((l) => l.duration ?? l.text.length / 13 + 0.5);
const TOTAL_DURATION = LINE_DURATIONS.reduce((a, b) => a + b, 0);

function buildBars(count = 90) {
  let seed = 42;
  const bars = [];
  for (let i = 0; i < count; i++) {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    bars.push(0.15 + ((seed % 100) / 100) * 0.85);
  }
  return bars;
}

const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

function wordRangeAt(text, charIndex) {
  const before = text.slice(0, Math.max(0, charIndex));
  const start = before.lastIndexOf(' ') + 1;
  const rest = text.slice(start);
  const wordLen = rest.match(/^\S+/)?.[0]?.length || 1;
  return [start, start + wordLen];
}

export default function AudioPlayerWidget() {
  const [playing, setPlaying] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState(-1);
  const [wordRange, setWordRange] = useState(null);
  const [progress, setProgress] = useState(0);
  const [voices, setVoices] = useState([]);
  const bars = useRef(buildBars()).current;
  const scrollRef = useRef(null);
  const audioRef = useRef(null);
  const rafRef = useRef(null);
  const elapsedBeforeLineRef = useRef(0);
  // Bumped on every play/stop -- async callbacks (speech events, audio
  // events, rAF ticks) compare against this and no-op if it's moved on,
  // which is what actually fixes "pause doesn't stop": those callbacks used
  // to keep firing and re-queuing the next line even after cancel().
  const sessionRef = useRef(0);

  useEffect(() => {
    if (!speechSupported) return;
    const load = () => setVoices(window.speechSynthesis.getVoices());
    load();
    window.speechSynthesis.addEventListener('voiceschanged', load);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', load);
  }, []);

  const englishVoices = voices.filter((v) => v.lang?.startsWith('en'));
  const pool = englishVoices.length ? englishVoices : voices;
  const customerVoice = pool.find((v) => /male|david|guy|alex/i.test(v.name)) || pool[0];

  const stopTicker = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
  };

  const stop = useCallback(() => {
    sessionRef.current += 1;
    if (speechSupported) window.speechSynthesis.cancel();
    const audioEl = audioRef.current;
    if (audioEl) {
      audioEl.onended = null;
      audioEl.ontimeupdate = null;
      audioEl.pause();
    }
    stopTicker();
    setPlaying(false);
  }, []);

  useEffect(() => stop, [stop]);

  const playFrom = useCallback(
    (startIdx) => {
      const mySession = ++sessionRef.current;
      let idx = startIdx;
      elapsedBeforeLineRef.current = LINE_DURATIONS.slice(0, startIdx).reduce((a, b) => a + b, 0);

      const finish = () => {
        setPlaying(false);
        setActiveLineIdx(-1);
        setWordRange(null);
        setProgress(0);
      };

      const advance = () => {
        if (mySession !== sessionRef.current) return;
        elapsedBeforeLineRef.current += LINE_DURATIONS[idx];
        idx += 1;
        playNext();
      };

      function playNext() {
        if (mySession !== sessionRef.current) return;
        if (idx >= demoTranscript.length) {
          finish();
          return;
        }
        const line = demoTranscript[idx];
        setActiveLineIdx(idx);
        setWordRange(null);

        if (line.role === 'agent') {
          const audioEl = audioRef.current;
          audioEl.src = line.audio;
          audioEl.currentTime = 0;
          audioEl.ontimeupdate = () => {
            if (mySession !== sessionRef.current) return;
            setProgress(elapsedBeforeLineRef.current + audioEl.currentTime);
            const dur = audioEl.duration || line.duration;
            setWordRange(wordRangeAt(line.text, Math.floor((audioEl.currentTime / dur) * line.text.length)));
          };
          audioEl.onended = advance;
          audioEl.play().catch(advance);
        } else {
          const utter = new SpeechSynthesisUtterance(line.text);
          utter.voice = customerVoice;
          utter.rate = 1.0;
          utter.pitch = 0.9;
          const lineStartMs = performance.now();

          utter.onboundary = (e) => {
            if (mySession !== sessionRef.current) return;
            if (e.name && e.name !== 'word') return;
            setWordRange(wordRangeAt(line.text, e.charIndex ?? 0));
          };
          const tick = () => {
            if (mySession !== sessionRef.current) return;
            setProgress(elapsedBeforeLineRef.current + (performance.now() - lineStartMs) / 1000);
            rafRef.current = requestAnimationFrame(tick);
          };
          rafRef.current = requestAnimationFrame(tick);

          utter.onend = () => {
            stopTicker();
            advance();
          };
          utter.onerror = () => {
            stopTicker();
            advance();
          };
          window.speechSynthesis.speak(utter);
        }
      }

      playNext();
    },
    [customerVoice]
  );

  const toggle = () => {
    if (playing) {
      stop();
    } else {
      setPlaying(true);
      playFrom(activeLineIdx >= 0 ? activeLineIdx : 0);
    }
  };

  useEffect(() => {
    const el = scrollRef.current?.children?.[activeLineIdx];
    el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [activeLineIdx]);

  const progressRatio = TOTAL_DURATION ? progress / TOTAL_DURATION : 0;

  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-xl shadow-neutral-900/10">
      <audio ref={audioRef} preload="none" />
      <div className="flex items-center gap-3 border-b border-border p-4">
        <button
          onClick={toggle}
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
                  className={cn('w-full rounded-full transition-colors', isPlayed ? 'bg-highlight' : 'bg-neutral-200')}
                  style={{ height: `${h * 100}%` }}
                />
              );
            })}
          </div>
          <div className="mt-1 flex justify-between font-mono text-[10px] text-muted-foreground">
            <span>{formatDuration(progress)}</span>
            <span>{formatDuration(TOTAL_DURATION)}</span>
          </div>
        </div>

        <Volume2 className="h-4 w-4 shrink-0 text-muted-foreground" />
      </div>

      <div ref={scrollRef} className="scrollbar-thin max-h-64 space-y-3 overflow-y-auto p-4">
        {demoTranscript.map((line, idx) => {
          const isActive = idx === activeLineIdx && playing;
          return (
            <div key={idx} className={cn('flex', line.role === 'agent' ? 'justify-end' : 'justify-start')}>
              <div
                className={cn(
                  'max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed transition-all',
                  line.role === 'agent'
                    ? 'rounded-tr-sm bg-highlight text-neutral-900'
                    : 'rounded-tl-sm border border-border bg-neutral-50 text-neutral-600',
                  isActive && 'ring-2 ring-neutral-900/10'
                )}
              >
                <span
                  className={cn(
                    'mb-0.5 block text-[10px] font-bold uppercase tracking-wide',
                    line.role === 'agent' ? 'text-neutral-900/50' : 'text-neutral-400'
                  )}
                >
                  {line.role === 'agent' ? 'VOZ AI' : 'Customer'}
                </span>
                {isActive && wordRange ? (
                  <>
                    {line.text.slice(0, wordRange[0])}
                    <mark className="rounded bg-neutral-900 px-0.5 text-white">
                      {line.text.slice(wordRange[0], wordRange[1])}
                    </mark>
                    {line.text.slice(wordRange[1])}
                  </>
                ) : (
                  line.text
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
