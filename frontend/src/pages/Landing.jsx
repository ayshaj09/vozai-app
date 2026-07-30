import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PhoneCall, Mic, PhoneCall as PhoneIcon, AlertTriangle, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import Navbar from '@/components/landing/Navbar.jsx';
import FeatureGrid from '@/components/landing/FeatureGrid.jsx';
import AudioPlayerWidget from '@/components/landing/AudioPlayerWidget.jsx';

const STAT_TONES = {
  blue: { blob: 'bg-blue-400', text: 'text-blue-700', icon: 'text-blue-500' },
  orange: { blob: 'bg-orange-400', text: 'text-orange-700', icon: 'text-orange-500' },
  green: { blob: 'bg-emerald-400', text: 'text-emerald-700', icon: 'text-emerald-500' },
};

function StatChip({ icon: Icon, tone, value, label, className = '' }) {
  const t = STAT_TONES[tone];
  return (
    <div
      className={`relative w-36 overflow-hidden rounded-2xl border border-white/60 bg-white/75 p-3.5 shadow-lg shadow-slate-900/10 backdrop-blur-xl ${className}`}
    >
      {/* "Faded ball of color" -- a soft blurred glow, not a solid fill. */}
      <div className={`pointer-events-none absolute -right-6 -top-8 h-20 w-20 rounded-full opacity-40 blur-2xl ${t.blob}`} aria-hidden />
      <Icon className={`relative h-4 w-4 ${t.icon}`} />
      <p className={`relative mt-2 text-lg font-semibold leading-none ${t.text}`}>{value}</p>
      <p className="relative mt-1 text-[11px] leading-tight text-slate-500">{label}</p>
    </div>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero -- headline sits directly on the aurora canvas, no boxed card */}
      <section className="relative mx-auto max-w-3xl px-4 pb-6 pt-14 text-center sm:px-6 lg:pt-20">
        <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-fuchsia-400/25 blur-3xl" aria-hidden />

        <div className="relative flex flex-col items-center">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-fuchsia-200 bg-fuchsia-50 px-3 py-1 text-xs font-medium text-fuchsia-700">
            <Mic className="h-3 w-3" />
            AI Voice Agent for Restaurants
          </span>

          <div className="mt-4 flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fuchsia-400 opacity-60" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-fuchsia-500" />
            </span>
            <span className="text-xs font-medium uppercase tracking-widest text-fuchsia-600">
              Always listening
            </span>
          </div>

          <h1 className="text-balance mt-4 text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Never Miss a Call, <span className="text-fuchsia-600">Never Lose an Order</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-600">
            VOZ AI answers every call in under a second, takes accurate orders in your restaurant's
            voice, and pushes tickets straight to the kitchen — 24/7, no hold music.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/register">
              <Button size="lg">
                Register Restaurant
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <a href="#demo">
              <Button size="lg" variant="secondary">
                <PhoneCall className="h-4 w-4" />
                Listen to Live Demo
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Live demo -- performance stat chips float around the call recording
          card instead of stacking in a column, for a collage-style layout. */}
      <section id="demo" className="relative mx-auto max-w-2xl px-4 pb-20 pt-10 sm:px-6">
        <div className="relative">
          <div className="pointer-events-none absolute -left-20 top-1/3 hidden h-40 w-40 rounded-full bg-orange-300/25 blur-3xl lg:block" aria-hidden />
          <div className="pointer-events-none absolute -right-16 -top-10 hidden h-40 w-40 rounded-full bg-emerald-300/25 blur-3xl lg:block" aria-hidden />

          <StatChip
            icon={PhoneIcon}
            tone="blue"
            value="1,284"
            label="Calls handled this week"
            className="absolute -left-8 -top-10 z-10 hidden -rotate-6 lg:block xl:-left-16"
          />
          <StatChip
            icon={Zap}
            tone="green"
            value="<500ms"
            label="Response latency"
            className="absolute -right-8 -top-14 z-10 hidden rotate-6 lg:block xl:-right-16"
          />
          <StatChip
            icon={AlertTriangle}
            tone="orange"
            value="6.3%"
            label="Escalation rate"
            className="absolute -right-10 bottom-10 z-10 hidden -rotate-3 lg:block xl:-right-20"
          />

          <p className="mb-3 text-center text-xs font-medium uppercase tracking-widest text-slate-500">
            Simulated call recording
          </p>
          <AudioPlayerWidget />

          <div className="mt-4 grid grid-cols-3 gap-3 lg:hidden">
            <StatChip icon={PhoneIcon} tone="blue" value="1,284" label="Calls this week" className="w-full" />
            <StatChip icon={AlertTriangle} tone="orange" value="6.3%" label="Escalation rate" className="w-full" />
            <StatChip icon={Zap} tone="green" value="<500ms" label="Latency" className="w-full" />
          </div>
        </div>
      </section>

      <FeatureGrid />

      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/65 px-6 py-14 text-center shadow-xl shadow-slate-900/5 backdrop-blur-xl">
          <div
            className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-emerald-300/25 blur-3xl"
            aria-hidden
          />
          <div className="relative flex flex-col items-center gap-4">
            <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
              Ready to stop losing orders to hold music?
            </h2>
            <p className="max-w-md text-sm text-slate-600">
              Set up VOZ AI for your restaurant in minutes — no hardware, no contracts.
            </p>
            <Link to="/register">
              <Button size="lg">
                Register Restaurant
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <span>© {new Date().getFullYear()} VOZ AI. All rights reserved.</span>
          <span>Built for restaurants that never want a call to go to voicemail.</span>
        </div>
      </footer>
    </div>
  );
}
