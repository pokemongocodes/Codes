import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/codes';

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <div className="divide-y-2 divide-[#111111]/15 border-y-2 border-[#111111]">
      {FAQ_ITEMS.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div key={faq.id}>
            <button
              type="button"
              id={`faq-trigger-${faq.id}`}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${faq.id}`}
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              className="w-full py-4 sm:py-5 px-2 rounded-2xl text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
            >
              <span className="text-base sm:text-lg font-bold text-[#111111]">
                {faq.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#111111] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <div
              id={`faq-panel-${faq.id}`}
              role="region"
              aria-labelledby={`faq-trigger-${faq.id}`}
              hidden={!isOpen}
              className="pb-5 px-2 pr-6 text-sm sm:text-base text-[#3F3F46] leading-relaxed max-w-3xl"
            >
              {faq.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}