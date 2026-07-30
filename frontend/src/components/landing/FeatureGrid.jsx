import React from 'react';
import { Zap, RefreshCw, ChefHat, PhoneForwarded } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useInView } from '@/hooks/useInView.js';

const CARD_STYLES = {
  black: 'bg-neutral-900 text-white',
  yellow: 'bg-highlight text-neutral-900',
  white: 'bg-white text-neutral-900 border border-border',
};

const ICON_STYLES = {
  black: 'bg-white/10 text-white',
  yellow: 'bg-black/10 text-neutral-900',
  white: 'bg-blue-50 text-blue-600',
};

const features = [
  {
    icon: Zap,
    title: 'Low-Latency Voice Engine',
    description:
      'Sub-500ms response times powered by streaming speech pipelines — conversations feel human, not robotic.',
    span: 'lg:col-span-2',
    card: 'black',
  },
  {
    icon: RefreshCw,
    title: 'Dynamic Menu Sync',
    description: 'Toggle an item out of stock and the agent stops offering it on the very next call.',
    span: 'lg:col-span-1',
    card: 'white',
  },
  {
    icon: ChefHat,
    title: 'Kitchen Ticket Pushing',
    description: 'Orders land straight on your KDS board with special instructions transcribed verbatim.',
    span: 'lg:col-span-1',
    card: 'white',
  },
  {
    icon: PhoneForwarded,
    title: 'Emergency Human Handoff',
    description:
      'Low confidence or an upset customer triggers an instant transfer to your fallback line — no dead air.',
    span: 'lg:col-span-2',
    card: 'yellow',
  },
];

function FeatureCard({ feature, index }) {
  const [ref, inView] = useInView();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: inView ? `${index * 120}ms` : '0ms' }}
      className={cn(
        'group relative overflow-hidden rounded-3xl p-6 shadow-sm transition-all duration-700 ease-out hover:-translate-y-3 hover:shadow-xl hover:shadow-neutral-900/15',
        inView ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0',
        CARD_STYLES[feature.card],
        feature.span
      )}
    >
      <div className={cn('flex h-11 w-11 items-center justify-center rounded-xl', ICON_STYLES[feature.card])}>
        <feature.icon className="h-5 w-5" />
      </div>
      <h3 className="mt-4 text-lg font-bold">{feature.title}</h3>
      <p
        className={cn(
          'mt-2 text-sm leading-relaxed',
          feature.card === 'black' ? 'text-neutral-300' : feature.card === 'yellow' ? 'text-neutral-800' : 'text-muted-foreground'
        )}
      >
        {feature.description}
      </p>
    </div>
  );
}

export default function FeatureGrid() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-10 max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
          Built for restaurant lines
        </span>
        <h2 className="mt-3 text-3xl font-black text-neutral-900 sm:text-4xl">
          Everything your phone line needed, <span className="text-neutral-400">in one agent.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {features.map((feature, index) => (
          <FeatureCard key={feature.title} feature={feature} index={index} />
        ))}
      </div>
    </section>
  );
}
