import React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium',
  {
    variants: {
      variant: {
        default: 'border-accent/30 bg-accent/10 text-accent shadow-[0_0_12px_-2px_theme(colors.accent.DEFAULT/45%)]',
        secondary: 'border-border bg-black/5 text-slate-700',
        outline: 'border-border text-slate-700',
        success: 'border-emerald-200 bg-emerald-50 text-emerald-700 shadow-[0_0_12px_-2px_rgba(16,185,129,0.45)]',
        warning: 'border-amber-200 bg-amber-50 text-amber-700 shadow-[0_0_12px_-2px_rgba(245,158,11,0.45)]',
        destructive: 'border-rose-200 bg-rose-50 text-rose-700 shadow-[0_0_12px_-2px_rgba(244,63,94,0.45)]',
        magenta: 'border-fuchsia-200 bg-fuchsia-50 text-fuchsia-700 shadow-[0_0_12px_-2px_rgba(217,70,239,0.5)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

function Badge({ className, variant, ...props }) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
