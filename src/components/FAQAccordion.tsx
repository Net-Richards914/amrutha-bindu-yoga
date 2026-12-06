import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FAQItem } from '../data/faqs';

export function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="divide-y divide-[#234B3A]/12 border-y border-[#234B3A]/12">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-5">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`panel-${item.id}`}
                id={`button-${item.id}`}
                onClick={() => toggle(item.id)}
                className="flex w-full items-start justify-between gap-4 text-left font-serif text-xl font-medium text-[#234B3A] transition-colors hover:text-[#C47D60]"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`mt-1 h-5 w-5 shrink-0 text-[#856B52] transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            {isOpen && (
              <div
                id={`panel-${item.id}`}
                role="region"
                aria-labelledby={`button-${item.id}`}
                className="mt-3 pr-8 text-sm leading-relaxed text-[#234B3A]/85 sm:text-base"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
