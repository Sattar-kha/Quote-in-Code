import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#E5E9F0] border-b border-[#E5E9F0]">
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
              <span className="font-[var(--font-display)] text-[16px] md:text-[17px] font-medium text-[#191919] group-hover:text-[#0D6DF2] transition-colors">
                {item.question}
              </span>
              <span
                className="shrink-0 w-7 h-7 flex items-center justify-center text-[#666666] group-hover:text-[#0D6DF2] transition-colors"
                aria-hidden="true"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#0D6DF2]' : ''}`}
                />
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
                <p className="pb-6 pr-8 text-[14px] leading-[1.7] text-[#666666] max-w-3xl">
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
