import React from 'react';
import { Pencil } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card.jsx';
import { Badge } from '@/components/ui/badge.jsx';
import { cn, formatCurrency } from '@/lib/utils';

export default function MenuItemCard({ item, onToggleStock, onEdit }) {
  return (
    <Card className={cn('relative overflow-hidden transition-opacity', !item.isAvailable && 'opacity-70')}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-neutral-900">{item.name}</h3>
            <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{item.description}</p>
          </div>
          <button
            onClick={() => onEdit(item)}
            className="shrink-0 rounded-full p-1.5 text-muted-foreground hover:bg-black/5 hover:text-neutral-900"
            title="Edit item"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
        </div>

        {item.modifiers?.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {item.modifiers.map((mod) => (
              <Badge key={mod.name} variant="secondary">
                {mod.name} +{formatCurrency(mod.priceDelta)}
              </Badge>
            ))}
          </div>
        )}

        <div className="mt-4 flex items-center justify-between">
          <span className="text-base font-semibold text-neutral-900">{formatCurrency(item.price)}</span>

          <button
            type="button"
            role="switch"
            aria-checked={item.isAvailable}
            onClick={() => onToggleStock(item)}
            className={cn(
              'flex items-center gap-2 rounded-full border px-1 py-1 pr-2.5 text-xs font-medium transition-all',
              item.isAvailable
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700 shadow-[0_0_14px_-3px_rgba(16,185,129,0.55)]'
                : 'border-orange-200 bg-orange-50 text-orange-700 shadow-[0_0_14px_-3px_rgba(251,146,60,0.55)]'
            )}
          >
            <span
              className={cn(
                'flex h-5 w-9 items-center rounded-full transition-colors',
                item.isAvailable ? 'bg-emerald-500/50' : 'bg-orange-500/40'
              )}
            >
              <span
                className={cn(
                  'h-4 w-4 rounded-full bg-white shadow transition-transform',
                  item.isAvailable ? 'translate-x-[18px]' : 'translate-x-0.5'
                )}
              />
            </span>
            {item.isAvailable ? 'In Stock' : 'Out of Stock'}
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
