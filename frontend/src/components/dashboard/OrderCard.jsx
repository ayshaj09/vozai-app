import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import StatusBadge from '@/components/dashboard/StatusBadge.jsx';
import OrderTimer from '@/components/dashboard/OrderTimer.jsx';
import { formatCurrency } from '@/lib/utils';

const nextStatus = { new: 'preparing', preparing: 'completed' };
const nextLabel = { new: 'Start Preparing', preparing: 'Mark Complete' };

export default function OrderCard({ order, onAdvance }) {
  const upcoming = nextStatus[order.status];

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-semibold text-neutral-900">Order #{order.id.slice(-4).toUpperCase()}</p>
            <p className="font-mono text-xs text-muted-foreground">{order.customerPhone}</p>
            <div className="mt-1.5">
              <StatusBadge status={order.status} />
            </div>
          </div>
          <OrderTimer since={order.createdAt} />
        </div>

        <ul className="mt-3 space-y-2">
          {order.items.map((item, idx) => (
            <li key={idx} className="text-sm">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-neutral-700">
                  {item.quantity}× {item.name}
                </span>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {formatCurrency(item.unitPrice * item.quantity)}
                </span>
              </div>
              {item.modifiers?.length > 0 && (
                <p className="text-xs text-muted-foreground">
                  {item.modifiers.map((m) => m.name).join(', ')}
                </p>
              )}
              {item.specialInstructions && (
                <p className="mt-0.5 text-xs italic text-accent">"{item.specialInstructions}"</p>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
          <span className="text-sm font-semibold text-neutral-900">{formatCurrency(order.totalAmount)}</span>
          {upcoming && (
            <Button size="sm" variant={upcoming === 'completed' ? 'default' : 'secondary'} onClick={() => onAdvance(order.id, upcoming)}>
              {upcoming === 'completed' ? <CheckCircle2 className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
              {nextLabel[order.status]}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
