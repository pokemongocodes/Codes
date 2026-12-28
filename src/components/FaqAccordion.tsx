import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/codes';

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#DCE7F2] border-y border-[#DCE7F2]">
      {FAQ_ITEMS.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div key={faq.id} className="bg-transparent">
            <button
              type="button"
              id={`faq-trigger-${faq.id}`}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${faq.id}`}
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] rounded-lg"
            >
              <span className="text-base sm:text-lg font-semibold text-[#102438] group-hover:text-[#0284C7] transition-colors">
                {faq.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#5E768E] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#0284C7]' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <div
              id={`faq-panel-${faq.id}`}
              role="region"
              aria-labelledby={`faq-trigger-${faq.id}`}
              hidden={!isOpen}
              className="pb-5 pr-6 text-sm sm:text-base text-[#4D647A] leading-relaxed max-w-3xl"
            >
              {faq.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
