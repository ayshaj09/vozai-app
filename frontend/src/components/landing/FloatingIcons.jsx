import React from 'react';
import { Mic, PhoneCall, Utensils, ChefHat, Bell, Headphones, Soup, MessageSquareText, Pizza, Clock } from 'lucide-react';

const ICONS = [
  { Icon: Mic, className: 'left-[6%] top-[14%] h-9 w-9 -rotate-12', duration: '7s', delay: '0s' },
  { Icon: PhoneCall, className: 'right-[8%] top-[10%] h-7 w-7 rotate-12', duration: '8.5s', delay: '0.6s' },
  { Icon: Pizza, className: 'left-[14%] top-[46%] h-8 w-8 rotate-6', duration: '9s', delay: '1.4s' },
  { Icon: ChefHat, className: 'right-[12%] top-[38%] h-10 w-10 -rotate-6', duration: '7.5s', delay: '2.1s' },
  { Icon: Bell, className: 'left-[8%] top-[74%] h-7 w-7 rotate-12', duration: '8s', delay: '0.9s' },
  { Icon: Headphones, className: 'right-[6%] top-[68%] h-9 w-9 -rotate-12', duration: '9.5s', delay: '1.8s' },
  { Icon: Soup, className: 'left-[24%] top-[88%] h-8 w-8 -rotate-6', duration: '8.2s', delay: '2.6s' },
  { Icon: MessageSquareText, className: 'right-[22%] top-[86%] h-7 w-7 rotate-6', duration: '7.8s', delay: '0.3s' },
  { Icon: Clock, className: 'left-[46%] top-[6%] h-6 w-6 rotate-12', duration: '9.2s', delay: '1.1s' },
  { Icon: Utensils, className: 'right-[40%] top-[92%] h-7 w-7 -rotate-12', duration: '8.8s', delay: '2s' },
];

export default function FloatingIcons() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 hidden overflow-hidden sm:block">
      {ICONS.map(({ Icon, className, duration, delay }, i) => (
        <Icon
          key={i}
          className={`absolute animate-float text-neutral-900 opacity-[0.07] ${className}`}
          style={{ animationDuration: duration, animationDelay: delay }}
        />
      ))}
    </div>
  );
}
