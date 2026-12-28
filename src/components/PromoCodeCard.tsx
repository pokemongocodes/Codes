import { Check, Eye, Link2, Lock } from 'lucide-react';
import type { PromoCodeItem } from '../data/codes';
import { maskPromoCode } from '../utils/codes';

interface PromoCodeCardProps {
  item: PromoCodeItem;
  isRevealed: boolean;
  isRedeemed: boolean;
  isLinkCopied: boolean;
  onOpenReveal: (item: PromoCodeItem) => void;
  onCopyShareLink: (item: PromoCodeItem) => void;
}

export function PromoCodeCard({
  item,
  isRevealed,
  isRedeemed,
  isLinkCopied,
  onOpenReveal,
  onCopyShareLink,
}: PromoCodeCardProps) {
  return (
    <article
      className={`group rounded-2xl border p-5 sm:p-6 transition-colors duration-200 flex flex-col justify-between gap-5 ${
        isRedeemed
          ? 'bg-[#F8FBFD] border-[#E2EBF3]'
          : 'bg-white border-[#DCE7F2] hover:border-[#0EA5E9]/60 shadow-[0_2px_12px_rgba(16,36,56,0.04)]'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 text-xs text-[#5E768E]">
          <span>
            {item.category} <span aria-hidden="true">·</span> {item.availability}
          </span>
          <span className="tabular-nums shrink-0">{item.addedDate}</span>
        </div>

        <h3 className="mt-2.5 text-lg sm:text-xl font-bold text-[#102438] tracking-tight leading-snug">
          {item.title}
        </h3>
        <p className="mt-1.5 text-sm text-[#4D647A] leading-relaxed">{item.rewardSummary}</p>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3 rounded-xl bg-[#F4F8FC] border border-[#E5EEF6] px-3.5 py-2.5">
          <span
            className={`font-mono text-sm font-medium tracking-wider truncate ${
              isRevealed ? 'text-[#102438]' : 'text-[#5E768E]'
            }`}
          >
            {isRevealed ? item.code : maskPromoCode(item.code)}
          </span>
          {isRedeemed ? (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857] shrink-0">
              <Check className="w-3.5 h-3.5" />
              Redeemed
            </span>
          ) : isRevealed ? (
            <span className="text-xs font-medium text-[#0284C7] shrink-0">Revealed</span>
          ) : (
            <Lock className="w-3.5 h-3.5 text-[#7A91A8] shrink-0" aria-hidden="true" />
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenReveal(item)}
            aria-label={`${isRevealed ? 'Open' : 'Reveal'} code for ${item.title}`}
            className={`flex-1 min-h-11 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] ${
              isRevealed
                ? 'bg-[#EEF5FC] hover:bg-[#DFEBF8] text-[#102438]'
                : 'bg-[#0284C7] hover:bg-[#0369A1] text-white'
            }`}
          >
            {isRevealed ? (
              <>View Code</>
            ) : (
              <>
                <Eye className="w-4 h-4 shrink-0" />
                Reveal Code
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onCopyShareLink(item)}
            aria-label={`Copy shareable reveal link for ${item.title}`}
            title="Copy direct Pokéball reveal link"
            className="min-h-11 min-w-11 px-3 rounded-xl border border-[#DCE7F2] bg-white hover:bg-[#F4F8FC] text-[#4D647A] hover:text-[#102438] transition-colors cursor-pointer flex items-center justify-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
          >
            {isLinkCopied ? (
              <Check className="w-4 h-4 text-[#059669]" />
            ) : (
              <Link2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
