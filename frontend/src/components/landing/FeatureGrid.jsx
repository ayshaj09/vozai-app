import React from 'react';
import { Zap, RefreshCw, ChefHat, PhoneForwarded } from 'lucide-react';
import { cn } from '@/lib/utils';

const TONES = {
  blue: 'border-blue-200 bg-blue-50 text-blue-600',
  green: 'border-emerald-200 bg-emerald-50 text-emerald-600',
  orange: 'border-orange-200 bg-orange-50 text-orange-600',
  magenta: 'border-fuchsia-200 bg-fuchsia-50 text-fuchsia-600',
};

const GLOWS = {
  blue: 'bg-blue-400',
  green: 'bg-emerald-400',
  orange: 'bg-orange-400',
  magenta: 'bg-fuchsia-400',
};

const features = [
  {
    icon: Zap,
    title: 'Low-Latency Voice Engine',
    description:
      'Sub-500ms response times powered by streaming speech pipelines — conversations feel human, not robotic.',
    span: 'lg:col-span-2',
    tone: 'orange',
  },
  {
    icon: RefreshCw,
    title: 'Dynamic Menu Sync',
    description: 'Toggle an item out of stock and the agent stops offering it on the very next call.',
    span: 'lg:col-span-1',
    tone: 'green',
  },
  {
    icon: ChefHat,
    title: 'Kitchen Ticket Pushing',
    description: 'Orders land straight on your KDS board with special instructions transcribed verbatim.',
    span: 'lg:col-span-1',
    tone: 'magenta',
  },
  {
    icon: PhoneForwarded,
    title: 'Emergency Human Handoff',
    description:
      'Low confidence or an upset customer triggers an instant transfer to your fallback line — no dead air.',
    span: 'lg:col-span-2',
    tone: 'blue',
  },
];

export default function FeatureGrid() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-10 max-w-2xl">
        <span className="text-xs font-medium uppercase tracking-widest text-accent">
          Built for restaurant lines
        </span>
        <h2 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
          Everything your phone line needed, in one agent
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.title}
            className={cn(
              'group relative overflow-hidden rounded-3xl border border-white/60 bg-white/65 p-6 shadow-lg shadow-slate-900/5 backdrop-blur-xl transition-colors hover:border-white/90',
              feature.span
            )}
          >
            <div
              className={cn(
                'pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity group-hover:opacity-20',
                GLOWS[feature.tone]
              )}
              aria-hidden
            />
            <div className={cn('relative flex h-11 w-11 items-center justify-center rounded-xl border', TONES[feature.tone])}>
              <feature.icon className="h-5 w-5" />
            </div>
            <h3 className="relative mt-4 text-lg font-semibold text-slate-900">{feature.title}</h3>
            <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
