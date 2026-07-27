import React from 'react';
import { Zap, RefreshCw, ChefHat, PhoneForwarded } from 'lucide-react';
import { cn } from '@/lib/utils';

const features = [
  {
    icon: Zap,
    title: 'Low-Latency Voice Engine',
    description:
      'Sub-500ms response times powered by streaming speech pipelines — conversations feel human, not robotic.',
    span: 'lg:col-span-2',
  },
  {
    icon: RefreshCw,
    title: 'Dynamic Menu Sync',
    description: 'Toggle an item out of stock and the agent stops offering it on the very next call.',
    span: 'lg:col-span-1',
  },
  {
    icon: ChefHat,
    title: 'Kitchen Ticket Pushing',
    description: 'Orders land straight on your KDS board with special instructions transcribed verbatim.',
    span: 'lg:col-span-1',
  },
  {
    icon: PhoneForwarded,
    title: 'Emergency Human Handoff',
    description:
      'Low confidence or an upset customer triggers an instant transfer to your fallback line — no dead air.',
    span: 'lg:col-span-2',
  },
];

export default function FeatureGrid() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-10 max-w-2xl">
        <span className="text-xs font-medium uppercase tracking-widest text-accent">
          Built for restaurant lines
        </span>
        <h2 className="mt-3 text-3xl font-semibold text-stone-100 sm:text-4xl">
          Everything your phone line needed, in one agent
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.title}
            className={cn(
              'group relative overflow-hidden rounded-2xl border border-border bg-card/60 p-6 transition-colors hover:border-accent/40',
              feature.span
            )}
          >
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/10 opacity-0 blur-3xl transition-opacity group-hover:opacity-100"
              aria-hidden
            />
            <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
              <feature.icon className="h-5 w-5" />
            </div>
            <h3 className="relative mt-4 text-lg font-semibold text-stone-100">{feature.title}</h3>
            <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
