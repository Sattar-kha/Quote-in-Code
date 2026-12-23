import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[var(--color-line-subtle)] border-t border-b border-[var(--color-line-subtle)]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const triggerId = `faq-trigger-${idx}`;
        return (
          <div key={item.question}>
            <button
              id={triggerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full py-6 flex items-center justify-between gap-6 text-left group cursor-pointer"
            >
              <span className="font-[var(--font-display)] text-lg md:text-[19px] font-medium text-[#191919] group-hover:text-[#0D6DF2] transition-colors">
                {item.question}
              </span>
              <span
                className={`shrink-0 w-9 h-9 rounded-sm border flex items-center justify-center transition-colors ${
                  isOpen
                    ? 'border-[#0D6DF2] bg-[#0D6DF2] text-white'
                    : 'border-[#DCEAFF] text-[#0D6DF2] group-hover:border-[#0D6DF2]'
                }`}
                aria-hidden="true"
              >
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-6 pr-12 type-b2 text-[#404040] max-w-3xl">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
