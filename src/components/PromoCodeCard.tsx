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
      className={`border p-5 flex flex-col justify-between gap-5 ${
        isRedeemed
          ? 'bg-[#F4F4F5] border-[#111111]/40'
          : 'bg-white border-[#111111]'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 text-xs font-mono uppercase tracking-wide text-[#52525B]">
          <span>
            {item.category} <span aria-hidden="true">/</span> {item.availability}
          </span>
          <span className="tabular-nums shrink-0">{item.addedDate}</span>
        </div>

        <h3 className="mt-2.5 text-lg font-bold text-[#111111] tracking-tight leading-snug">
          {item.title}
        </h3>
        <p className="mt-1.5 text-sm text-[#3F3F46] leading-relaxed">{item.rewardSummary}</p>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3 bg-[#F4F4F5] border border-[#111111]/25 px-3 py-2.5">
          <span
            className={`font-mono text-sm font-medium tracking-wider truncate ${
              isRevealed ? 'text-[#111111]' : 'text-[#52525B]'
            }`}
          >
            {isRevealed ? item.code : maskPromoCode(item.code)}
          </span>
          {isRedeemed ? (
            <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-[#111111] shrink-0">
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              Redeemed
            </span>
          ) : isRevealed ? (
            <span className="text-xs font-semibold uppercase tracking-wide text-[#111111] shrink-0">
              Revealed
            </span>
          ) : (
            <Lock className="w-3.5 h-3.5 text-[#52525B] shrink-0" aria-hidden="true" />
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenReveal(item)}
            aria-label={`${isRevealed ? 'Open' : 'Reveal'} code for ${item.title}`}
            className={`flex-1 min-h-10 px-4 py-2 text-sm font-semibold border border-[#111111] cursor-pointer whitespace-nowrap flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
              isRevealed
                ? 'bg-white hover:bg-[#F4F4F5] text-[#111111]'
                : 'bg-[#111111] hover:bg-[#27272A] text-white'
            }`}
          >
            {isRevealed ? (
              <>View Code</>
            ) : (
              <>
                <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                Reveal Code
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onCopyShareLink(item)}
            aria-label={`Copy shareable reveal link for ${item.title}`}
            title="Copy direct reveal link"
            className="min-h-10 min-w-10 px-3 border border-[#111111] bg-white hover:bg-[#F4F4F5] text-[#111111] cursor-pointer flex items-center justify-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            {isLinkCopied ? (
              <Check className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Link2 className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </article>
  );
}