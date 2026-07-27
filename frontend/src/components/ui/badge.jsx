import React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium',
  {
    variants: {
      variant: {
        default: 'border-accent/30 bg-accent/10 text-accent',
        secondary: 'border-border bg-white/5 text-stone-300',
        outline: 'border-border text-stone-300',
        success: 'border-accent/30 bg-accent/10 text-accent',
        warning: 'border-amber-500/30 bg-amber-500/10 text-amber-400',
        destructive: 'border-red-500/30 bg-red-500/10 text-red-400',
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
