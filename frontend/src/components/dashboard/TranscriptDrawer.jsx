import React from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet.jsx';
import { Badge } from '@/components/ui/badge.jsx';
import StatusBadge from '@/components/dashboard/StatusBadge.jsx';
import WaveformPlayer from '@/components/dashboard/WaveformPlayer.jsx';
import { cn, formatCurrency, formatDuration, formatClockTime } from '@/lib/utils';

export default function TranscriptDrawer({ open, onOpenChange, call }) {
  if (!call) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent onClose={() => onOpenChange(false)}>
        <SheetHeader>
          <div className="flex items-center justify-between pr-8">
            <SheetTitle>Call Transcript</SheetTitle>
            <StatusBadge status={call.status} />
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <span className="font-mono">{call.customerPhone}</span>
            <span>•</span>
            <span>{formatClockTime(call.createdAt)}</span>
            <span>•</span>
            <span>{formatDuration(call.durationSeconds)} duration</span>
          </div>
        </SheetHeader>

        <div className="space-y-6 p-6">
          <WaveformPlayer durationSeconds={call.durationSeconds} seed={call.id} />

          <div>
            <h3 className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Conversation
            </h3>
            <div className="space-y-3">
              {call.transcript.map((line, idx) => {
                const isAgent = line.role === 'agent';
                return (
                  <div key={idx} className={cn('flex', isAgent ? 'justify-start' : 'justify-end')}>
                    <div className={cn('max-w-[80%]', isAgent ? 'items-start' : 'items-end', 'flex flex-col gap-1')}>
                      <span className="px-1 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                        {isAgent ? 'VOZ AI' : 'Customer'} · {formatDuration(line.timestampSeconds)}
                      </span>
                      <div
                        className={cn(
                          'rounded-2xl px-3.5 py-2 text-sm leading-relaxed',
                          isAgent
                            ? 'rounded-tl-sm border border-border bg-neutral-50 text-neutral-700'
                            : 'rounded-tr-sm bg-accent/10 text-neutral-900'
                        )}
                      >
                        {line.text}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {call.orderPayload && (
            <div>
              <h3 className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Extracted Order Payload
              </h3>
              <div className="rounded-xl border border-border bg-neutral-50 p-4">
                <div className="space-y-2">
                  {call.orderPayload.items.map((item, idx) => (
                    <div key={idx} className="flex items-start justify-between gap-3 text-sm">
                      <div>
                        <span className="text-neutral-700">
                          {item.quantity}× {item.name}
                        </span>
                        {item.specialInstructions && (
                          <p className="text-xs italic text-accent">"{item.specialInstructions}"</p>
                        )}
                        {item.modifiers?.length > 0 && (
                          <p className="text-xs text-muted-foreground">
                            {item.modifiers.map((m) => m.name).join(', ')}
                          </p>
                        )}
                      </div>
                      <span className="shrink-0 text-muted-foreground">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-border pt-3 text-sm font-semibold text-neutral-900">
                  <span>Total</span>
                  <span>{formatCurrency(call.orderPayload.totalAmount)}</span>
                </div>
              </div>
              <pre className="scrollbar-thin mt-3 max-h-56 overflow-auto rounded-xl border border-border bg-neutral-50 p-3 text-[11px] leading-relaxed text-blue-700">
                <code>{JSON.stringify(call.orderPayload, null, 2)}</code>
              </pre>
            </div>
          )}

          {!call.orderPayload && (
            <div className="rounded-xl border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
              No order was placed on this call.
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
