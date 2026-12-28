import { useState } from 'react';
import { ArrowLeft, Check, Copy, ExternalLink, Lock } from 'lucide-react';
import { buildOfficialRedeemUrl, type PromoCodeItem } from '../data/codes';

interface UnlockedCodesPageProps {
  codes: PromoCodeItem[];
  redeemedIds: string[];
  isOwnerPreview: boolean;
  onToggleRedeemed: (id: string) => void;
  onBackToMain: () => void;
  onExitPreview?: () => void;
}

async function copyText(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export function UnlockedCodesPage({
  codes,
  redeemedIds,
  isOwnerPreview,
  onToggleRedeemed,
  onBackToMain,
  onExitPreview,
}: UnlockedCodesPageProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const handleCopyOne = async (item: PromoCodeItem) => {
    const ok = await copyText(item.code);
    if (!ok) {
      return;
    }
    setCopiedId(item.id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === item.id ? null : current));
    }, 2000);
  };

  const handleCopyAll = async () => {
    const text = codes.map((c) => `${c.title}: ${c.code}`).join('\n');
    const ok = await copyText(text);
    if (!ok) {
      return;
    }
    setCopiedAll(true);
    window.setTimeout(() => setCopiedAll(false), 2200);
  };

  return (
    <section className="bg-white rounded-3xl border-2 border-[#111111] px-6 py-8 sm:px-10 sm:py-12">
      <div className="flex flex-col items-center text-center pb-8 border-b-2 border-[#111111]">
        <h1 className="pokemon-title text-[clamp(1.9rem,4.4vw,3rem)] leading-[1.1]">
          All Codes Unlocked
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#3F3F46] max-w-xl">
          Copy any active promo code below and redeem it directly on the official Pokémon GO Web Store.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleCopyAll}
            className="min-h-11 px-6 py-2.5 rounded-full bg-[#111111] hover:bg-[#27272A] text-white border-2 border-[#111111] text-sm font-semibold cursor-pointer inline-flex items-center gap-2 whitespace-nowrap"
          >
            {copiedAll ? (
              <>
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                Copied All Codes
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                Copy All Codes
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onBackToMain}
            className="min-h-11 px-5 py-2.5 rounded-full bg-white hover:bg-[#F4F4F5] text-[#111111] border-2 border-[#111111] text-sm font-semibold cursor-pointer inline-flex items-center gap-2 whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            Home
          </button>

          {isOwnerPreview && onExitPreview && (
            <button
              type="button"
              onClick={onExitPreview}
              className="min-h-11 px-5 py-2.5 rounded-full bg-white hover:bg-[#F4F4F5] text-[#111111] border-2 border-[#111111] text-sm font-semibold cursor-pointer inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
              Exit Preview
            </button>
          )}
        </div>
      </div>

      {codes.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          {codes.map((item) => {
            const isRedeemed = redeemedIds.includes(item.id);
            const isCopied = copiedId === item.id;
            return (
              <article
                key={item.id}
                className={`rounded-3xl border-2 p-5 sm:p-6 flex flex-col justify-between gap-4 ${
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

                  <h2 className="mt-2 text-xl font-bold text-[#111111] tracking-tight">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-sm text-[#3F3F46]">{item.rewardSummary}</p>
                </div>

                <div className="rounded-2xl bg-[#F4F4F5] border-2 border-[#111111] px-4 py-3.5 text-center">
                  <code className="font-mono text-lg sm:text-xl font-bold tracking-wider text-[#111111] select-all break-all">
                    {item.code}
                  </code>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyOne(item)}
                    className="flex-1 min-h-11 px-4 py-2 rounded-full bg-[#111111] hover:bg-[#27272A] text-white border-2 border-[#111111] text-sm font-semibold cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                        Copy Code
                      </>
                    )}
                  </button>

                  <a
                    href={buildOfficialRedeemUrl(item.code)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-11 px-4 py-2 rounded-full bg-white hover:bg-[#F4F4F5] text-[#111111] border-2 border-[#111111] text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Redeem
                  </a>
                </div>

                <div className="pt-2 border-t border-[#111111]/15 flex items-center justify-between gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => onToggleRedeemed(item.id)}
                    className="inline-flex items-center gap-2 font-semibold text-[#111111] cursor-pointer min-h-8"
                  >
                    <span
                      aria-hidden="true"
                      className={`w-4 h-4 rounded-full border-2 border-[#111111] flex items-center justify-center ${
                        isRedeemed ? 'bg-[#111111] text-white' : 'bg-white'
                      }`}
                    >
                      {isRedeemed && <Check className="w-2.5 h-2.5" />}
                    </span>
                    {isRedeemed ? 'Redeemed' : 'Mark as redeemed'}
                  </button>
                  {item.notes && (
                    <span className="text-[#52525B] truncate max-w-[60%] text-right">
                      {item.notes}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="mt-8 rounded-3xl border-2 border-[#111111] bg-[#F4F4F5] px-6 py-12 text-center">
          <p className="text-base font-semibold text-[#111111]">No records found.</p>
        </div>
      )}
    </section>
  );
}