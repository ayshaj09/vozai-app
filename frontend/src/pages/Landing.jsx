import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PhoneCall, Mic, PhoneCall as PhoneIcon, AlertTriangle, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import Navbar from '@/components/landing/Navbar.jsx';
import FloatingIcons from '@/components/landing/FloatingIcons.jsx';
import FeatureGrid from '@/components/landing/FeatureGrid.jsx';
import Faq from '@/components/landing/Faq.jsx';
import AudioPlayerWidget from '@/components/landing/AudioPlayerWidget.jsx';
import { useInView } from '@/hooks/useInView.js';

const STAT_TONES = {
  blue: { icon: 'bg-blue-50 text-blue-600', text: 'text-blue-700' },
  orange: { icon: 'bg-orange-50 text-orange-600', text: 'text-orange-700' },
  green: { icon: 'bg-emerald-50 text-emerald-600', text: 'text-emerald-700' },
};

function StatChip({ icon: Icon, tone, value, label, className = '', wide = false, delay = '0s' }) {
  const t = STAT_TONES[tone];
  return (
    <div className={className}>
      <div
        className={`animate-float overflow-hidden rounded-2xl border border-border bg-white p-3.5 shadow-lg shadow-neutral-900/10 ${wide ? 'w-full' : 'w-36'}`}
        style={{ animationDelay: delay }}
      >
        <span className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${t.icon}`}>
          <Icon className="h-3.5 w-3.5" />
        </span>
        <p className={`mt-2 text-lg font-bold leading-none ${t.text}`}>{value}</p>
        <p className="mt-1 text-[11px] leading-tight text-neutral-500">{label}</p>
      </div>
    </div>
  );
}

const MARQUEE_TAGS = [
  'Order Taking',
  'Menu Sync',
  'Kitchen Tickets',
  '24/7 Coverage',
  'Human Handoff',
  'Call Transcripts',
  'Upsell Prompts',
  'Caller Recall',
];

function Marquee() {
  const tags = [...MARQUEE_TAGS, ...MARQUEE_TAGS];
  return (
    <div className="w-full overflow-hidden bg-neutral-900 py-7">
      <div className="flex w-max animate-marquee gap-4">
        {tags.map((tag, i) => (
          <span
            key={i}
            className="flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-neutral-900 shadow-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-highlight" />
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Landing() {
  const [demoRef, demoInView] = useInView();
  const [ctaRef, ctaInView] = useInView();

  return (
    <div className="min-h-screen">
      <FloatingIcons />
      <Navbar />

      {/* Hero -- bold black headline with a highlighter-style accent, no
          boxed card, matching Loman's flat cream-canvas hero. Each element
          cascades in on mount instead of the whole block popping in at once. */}
      <section className="relative mx-auto max-w-3xl px-4 pb-6 pt-14 text-center sm:px-6 lg:pt-20">
        <div className="flex flex-col items-center">
          <span className="animate-in fade-in slide-in-from-top-2 duration-500 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-white px-3 py-1 text-xs font-semibold text-neutral-700 shadow-sm">
            <Mic className="h-3 w-3" />
            AI Voice Agent for Restaurants
          </span>

          <div className="animate-in fade-in duration-500 [animation-delay:120ms] [animation-fill-mode:both] mt-4 flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
              Always listening
            </span>
          </div>

          <h1 className="animate-in fade-in slide-in-from-bottom-8 duration-700 [animation-delay:220ms] [animation-fill-mode:both] text-balance mt-4 text-4xl font-black leading-tight text-neutral-900 sm:text-5xl lg:text-6xl">
            Never Miss a Call,
            <br />
            <span className="relative inline-block">
              <span className="absolute inset-x-0 bottom-1 h-3 -rotate-1 bg-highlight sm:h-4" aria-hidden />
              <span className="relative">Never Lose an Order</span>
            </span>
          </h1>
          <p className="animate-in fade-in slide-in-from-bottom-4 duration-700 [animation-delay:380ms] [animation-fill-mode:both] mt-5 max-w-xl text-lg text-neutral-600">
            VOZ AI answers every call in under a second, takes accurate orders in your restaurant's
            voice, and pushes tickets straight to the kitchen — 24/7, no hold music.
          </p>
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 [animation-delay:520ms] [animation-fill-mode:both] mt-8 flex flex-wrap items-center justify-center gap-3">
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

      {/* Live demo -- swishes up into view as it's scrolled to, with
          performance stat chips that float around it continuously. */}
      <section id="demo" className="relative mx-auto max-w-2xl px-4 pb-20 pt-28 sm:px-6">
        <div
          ref={demoRef}
          className={`relative transition-all duration-700 ease-out ${demoInView ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}`}
        >
          <StatChip
            icon={PhoneIcon}
            tone="blue"
            value="1,284"
            label="Calls handled this week"
            delay="0s"
            className="absolute -left-8 -top-10 z-10 hidden -rotate-6 lg:block xl:-left-16"
          />
          <StatChip
            icon={Zap}
            tone="green"
            value="<500ms"
            label="Response latency"
            delay="1.3s"
            className="absolute -right-8 -top-14 z-10 hidden rotate-6 lg:block xl:-right-16"
          />
          <StatChip
            icon={AlertTriangle}
            tone="orange"
            value="6.3%"
            label="Escalation rate"
            delay="2.6s"
            className="absolute -right-10 bottom-10 z-10 hidden -rotate-3 lg:block xl:-right-20"
          />

          <p className="mb-3 text-center text-xs font-semibold uppercase tracking-widest text-neutral-500">
            Live voice demo — press play to listen
          </p>
          <AudioPlayerWidget />

          <div className="mt-4 grid grid-cols-3 gap-3 lg:hidden">
            <StatChip icon={PhoneIcon} tone="blue" value="1,284" label="Calls this week" wide delay="0s" />
            <StatChip icon={AlertTriangle} tone="orange" value="6.3%" label="Escalation rate" wide delay="1.3s" />
            <StatChip icon={Zap} tone="green" value="<500ms" label="Latency" wide delay="2.6s" />
          </div>
        </div>
      </section>

      <Marquee />

      <FeatureGrid />

      <Faq />

      <section className="mx-auto max-w-6xl px-4 pb-24 pt-4 sm:px-6">
        <div
          ref={ctaRef}
          className={`relative overflow-hidden rounded-3xl bg-neutral-900 px-6 py-14 text-center shadow-xl transition-all duration-700 ease-out ${ctaInView ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}`}
        >
          <div className="relative flex flex-col items-center gap-4">
            <h2 className="text-2xl font-black text-white sm:text-3xl">
              Ready to stop losing orders to hold music?
            </h2>
            <p className="max-w-md text-sm text-neutral-300">
              Set up VOZ AI for your restaurant in minutes — no hardware, no contracts.
            </p>
            <Link to="/register">
              <Button size="lg" className="bg-highlight text-highlight-foreground hover:bg-highlight/90">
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
