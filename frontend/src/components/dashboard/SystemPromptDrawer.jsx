import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet.jsx';
import { Button } from '@/components/ui/button.jsx';

export default function SystemPromptDrawer({ open, onOpenChange, items }) {
  const [copied, setCopied] = useState(false);

  const payload = items
    .filter((item) => item.isAvailable)
    .map((item) => ({
      name: item.name,
      category: item.category,
      price: item.price,
      description: item.description,
      modifiers: item.modifiers.map((m) => ({ name: m.name, priceDelta: m.priceDelta })),
    }));

  const json = JSON.stringify(payload, null, 2);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(json);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard API unavailable — ignore
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent onClose={() => onOpenChange(false)}>
        <SheetHeader>
          <SheetTitle>System Prompt JSON Preview</SheetTitle>
          <p className="mt-1 text-sm text-muted-foreground">
            This is the exact in-stock menu payload sent to the LiveKit voice agent on every call.
          </p>
        </SheetHeader>
        <div className="p-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {payload.length} in-stock item{payload.length === 1 ? '' : 's'}
            </span>
            <Button variant="secondary" size="sm" onClick={handleCopy}>
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy JSON'}
            </Button>
          </div>
          <pre className="scrollbar-thin max-h-[70vh] overflow-auto rounded-xl border border-border bg-base-soft p-4 text-xs leading-relaxed text-orange-300">
            <code>{json}</code>
          </pre>
        </div>
      </SheetContent>
    </Sheet>
  );
}
