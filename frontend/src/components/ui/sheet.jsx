import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

function Sheet({ open, onOpenChange, children }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onOpenChange?.(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onOpenChange]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={() => onOpenChange?.(false)}
      />
      {children}
    </div>
  );
}

function SheetContent({ className, children, onClose, side = 'right' }) {
  return (
    <div
      className={cn(
        'relative z-10 h-full w-full max-w-xl overflow-y-auto border-l border-border bg-cream-raised shadow-2xl',
        side === 'right' && 'animate-in slide-in-from-right',
        className
      )}
    >
      {onClose && (
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 rounded-full p-1 text-muted-foreground hover:bg-black/5 hover:text-neutral-900"
        >
          <X className="h-4 w-4" />
        </button>
      )}
      {children}
    </div>
  );
}

function SheetHeader({ className, ...props }) {
  return <div className={cn('border-b border-border p-6', className)} {...props} />;
}

function SheetTitle({ className, ...props }) {
  return <h2 className={cn('text-lg font-semibold text-neutral-900', className)} {...props} />;
}

export { Sheet, SheetContent, SheetHeader, SheetTitle };
