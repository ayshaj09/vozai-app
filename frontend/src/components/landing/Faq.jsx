import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useInView } from '@/hooks/useInView.js';

const FAQS = [
  {
    question: 'How fast does VOZ AI answer a call?',
    answer:
      'Under a second, every time. The agent picks up before the second ring, so callers never sit through hold music.',
  },
  {
    question: 'Does it know our current menu and prices?',
    answer:
      'Yes — the agent reads live from your menu. Mark an item out of stock and it stops offering that item on the very next call, no redeploy needed.',
  },
  {
    question: 'What happens if a caller wants to speak to a person?',
    answer:
      'If the agent detects low confidence, a complex request, or an upset caller, it instantly hands off to your fallback line instead of guessing.',
  },
  {
    question: 'How do orders reach the kitchen?',
    answer:
      'Every order is pushed straight to your Kitchen Display System as a ticket, with special instructions transcribed word-for-word.',
  },
  {
    question: 'Can I review what was actually said on a call?',
    answer:
      'Every call is recorded and transcribed, and available from your dashboard alongside audio playback and order details.',
  },
  {
    question: 'Do I need any special hardware or a contract?',
    answer:
      'No. VOZ AI works with your existing phone line and you can set it up in minutes — no hardware, no long-term contract.',
  },
];

function FaqItem({ faq, isOpen, onToggle }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-white">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
        aria-expanded={isOpen}
      >
        <span className="text-sm font-semibold text-neutral-400 sm:text-[1rem]">{faq.question}</span>
        <span
          className={cn(
            'flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-highlight transition-transform duration-300',
            isOpen && 'rotate-45'
          )}
        >
          <Plus className="h-3.5 w-3.5" />
        </span>
      </button>
      <div
        className={cn(
          'grid transition-all duration-300 ease-out',
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        )}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-4 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);
  const [ref, inView] = useInView();

  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <div
        ref={ref}
        className={`transition-all duration-700 ease-out ${inView ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}`}
      >
        <div className="mb-10 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
            Questions, answered
          </span>
          <h2 className="mt-3 text-3xl font-black text-neutral-900 sm:text-4xl">
            Frequently asked <span className="text-neutral-400">questions.</span>
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, index) => (
            <FaqItem
              key={faq.question}
              faq={faq}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
