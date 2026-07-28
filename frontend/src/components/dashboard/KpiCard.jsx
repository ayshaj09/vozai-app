import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card.jsx';
import { cn } from '@/lib/utils';

export default function KpiCard({ icon: Icon, label, value, delta, deltaLabel = 'vs last week' }) {
  const hasDelta = delta !== undefined && delta !== null && !Number.isNaN(delta);
  const isPositive = delta >= 0;

  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {label}
          </span>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent">
            <Icon className="h-4 w-4" />
          </div>
        </div>
        <p className="mt-3 text-2xl font-semibold text-stone-100">{value}</p>
        {/* No fabricated "vs last week" number when the caller doesn't pass
            one -- e.g. a real restaurant with too little history yet for a
            meaningful week-over-week comparison. */}
        {hasDelta && (
          <div className="mt-2 flex items-center gap-1 text-xs">
            <span
              className={cn(
                'flex items-center gap-0.5 font-medium',
                isPositive ? 'text-accent' : 'text-red-400'
              )}
            >
              {isPositive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
              {Math.abs(delta)}%
            </span>
            <span className="text-muted-foreground">{deltaLabel}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
