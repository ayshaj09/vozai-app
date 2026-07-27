import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function OrderTimer({ since }) {
  const [elapsed, setElapsed] = useState(() => Math.floor((Date.now() - new Date(since).getTime()) / 1000));

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed(Math.floor((Date.now() - new Date(since).getTime()) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [since]);

  const minutes = Math.floor(elapsed / 60);
  const seconds = elapsed % 60;
  const isLate = minutes >= 15;

  return (
    <span
      className={cn(
        'flex items-center gap-1 font-mono text-xs',
        isLate ? 'text-red-400' : 'text-muted-foreground'
      )}
    >
      <Clock className="h-3 w-3" />
      {minutes}:{seconds.toString().padStart(2, '0')}
    </span>
  );
}
