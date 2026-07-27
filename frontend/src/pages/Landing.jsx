import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PhoneCall, Mic } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import Navbar from '@/components/landing/Navbar.jsx';
import FeatureGrid from '@/components/landing/FeatureGrid.jsx';
import AudioPlayerWidget from '@/components/landing/AudioPlayerWidget.jsx';

export default function Landing() {
  return (
    <div className="min-h-screen bg-base">
      <Navbar />

      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_at_top,_#FF6A3426,_transparent_60%)]"
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
          <div className="flex flex-col justify-center">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
              <Mic className="h-3 w-3" />
              AI Voice Agent for Restaurants
            </span>
            <h1 className="text-balance mt-5 text-4xl font-semibold leading-tight text-stone-100 sm:text-5xl lg:text-6xl">
              Never Miss a Call, <span className="text-accent">Never Lose an Order</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              VOZ AI answers every call in under a second, takes accurate orders in your restaurant's
              voice, and pushes tickets straight to the kitchen — 24/7, no hold music.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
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
            <div className="mt-10 flex items-center gap-6 text-xs text-muted-foreground">
              <div>
                <p className="text-xl font-semibold text-stone-100">1,284</p>
                <p>Calls handled this week</p>
              </div>
              <div className="h-8 w-px bg-border" />
              <div>
                <p className="text-xl font-semibold text-stone-100">6.3%</p>
                <p>Escalation rate</p>
              </div>
              <div className="h-8 w-px bg-border" />
              <div>
                <p className="text-xl font-semibold text-stone-100">&lt;500ms</p>
                <p>Response latency</p>
              </div>
            </div>
          </div>

          <div id="demo" className="flex flex-col justify-center">
            <p className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Simulated call recording
            </p>
            <AudioPlayerWidget />
          </div>
        </div>
      </section>

      <FeatureGrid />

      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-card/60 px-6 py-14 text-center">
          <h2 className="text-2xl font-semibold text-stone-100 sm:text-3xl">
            Ready to stop losing orders to hold music?
          </h2>
          <p className="max-w-md text-sm text-muted-foreground">
            Set up VOZ AI for your restaurant in minutes — no hardware, no contracts.
          </p>
          <Link to="/register">
            <Button size="lg">
              Register Restaurant
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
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
