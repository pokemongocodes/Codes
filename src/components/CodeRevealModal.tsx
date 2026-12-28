import { useEffect, useState, useCallback, useRef } from 'react';
import { Check, Copy, ExternalLink, Link2, X } from 'lucide-react';
import { OFFICIAL_REDEEM_URL, type PromoCodeItem } from '../data/codes';
import { buildRevealShareUrl } from '../utils/codes';
import { PokeballGraphic } from './PokeballGraphic';

interface CodeRevealModalProps {
  item: PromoCodeItem | null;
  isRedeemed: boolean;
  onClose: () => void;
  onRevealed: (id: string) => void;
  onToggleRedeemed: (id: string) => void;
}

type RevealPhase = 'loading' | 'burst' | 'revealed';

const LOAD_DURATION_MS = 1550;
const BURST_DURATION_MS = 320;

async function copyTextSafe(text: string): Promise<boolean> {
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

export function CodeRevealModal({
  item,
  isRedeemed,
  onClose,
  onRevealed,
  onToggleRedeemed,
}: CodeRevealModalProps) {
  const [phase, setPhase] = useState<RevealPhase>('loading');
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const revealImmediately = useCallback(() => {
    clearTimers();
    setPhase('revealed');
    if (item) {
      onRevealed(item.id);
    }
  }, [clearTimers, item, onRevealed]);

  useEffect(() => {
    if (!item) {
      clearTimers();
      return;
    }

    setCopiedCode(false);
    setCopiedLink(false);
    setCopyFailed(false);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setPhase('revealed');
      onRevealed(item.id);
      return;
    }

    setPhase('loading');
    const burstTimer = window.setTimeout(() => {
      setPhase('burst');
    }, LOAD_DURATION_MS);

    const doneTimer = window.setTimeout(() => {
      setPhase('revealed');
      onRevealed(item.id);
    }, LOAD_DURATION_MS + BURST_DURATION_MS);

    timersRef.current = [burstTimer, doneTimer];

    return clearTimers;
  }, [item, clearTimers, onRevealed]);

  useEffect(() => {
    if (!item) {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) {
    return null;
  }

  const handleCopyCode = async () => {
    const ok = await copyTextSafe(item.code);
    if (ok) {
      setCopiedCode(true);
      setCopyFailed(false);
      window.setTimeout(() => setCopiedCode(false), 2200);
    } else {
      setCopyFailed(true);
    }
  };

  const handleCopyLink = async () => {
    const shareUrl = buildRevealShareUrl(
      window.location.origin,
      window.location.pathname,
      item.code
    );
    const ok = await copyTextSafe(shareUrl);
    if (ok) {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reveal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#102438]/65"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-[#DCE7F2] p-6 sm:p-8 text-center overflow-hidden">
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close code reveal dialog"
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full text-[#4D647A] hover:text-[#102438] hover:bg-[#EEF4FA] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
        >
          <X className="w-5 h-5" />
        </button>

        {phase !== 'revealed' ? (
          <div className="py-8 flex flex-col items-center justify-center" data-testid="pokeball-loader">
            <div className="relative flex items-center justify-center h-40 w-40 mb-5">
              {phase === 'burst' && (
                <>
                  <div className="absolute inset-4 rounded-full border-4 border-[#0EA5E9] animate-burst-ring" />
                  <div className="absolute inset-8 rounded-full bg-[#38BDF8]/30 animate-burst-ring" />
                </>
              )}
              <div
                className={
                  phase === 'loading'
                    ? 'animate-pokeball-shake'
                    : 'transition-transform duration-300 scale-125 opacity-0'
                }
              >
                <PokeballGraphic size={120} isCharging={phase === 'loading'} />
              </div>
            </div>

            <h2
              id="reveal-modal-title"
              className="text-xl font-bold text-[#102438] tracking-tight"
            >
              {phase === 'burst' ? 'Code caught!' : 'Opening Pokéball...'}
            </h2>
            <p className="mt-2 text-sm text-[#4D647A] max-w-xs">
              Preparing <span className="font-medium text-[#102438]">{item.title}</span> for redemption.
            </p>

            <button
              type="button"
              onClick={revealImmediately}
              className="mt-6 px-4 py-2 text-xs font-semibold text-[#4D647A] hover:text-[#0284C7] transition-colors cursor-pointer whitespace-nowrap"
            >
              Skip animation
            </button>
          </div>
        ) : (
          <div className="animate-reveal-pop pt-2" data-testid="revealed-code-panel">
            <div className="flex justify-center mb-4">
              <PokeballGraphic size={56} />
            </div>

            <p className="text-xs font-medium text-[#4D647A]">
              {item.category} <span aria-hidden="true">·</span> {item.availability}
            </p>
            <h2
              id="reveal-modal-title"
              className="mt-1.5 text-2xl font-bold text-[#102438] tracking-tight"
            >
              {item.title}
            </h2>
            <p className="mt-2 text-sm text-[#4D647A]">{item.rewardSummary}</p>

            <div className="mt-6 rounded-2xl bg-[#F4F8FC] border border-[#DCE7F2] px-4 py-5">
              <span className="block text-xs text-[#5E768E] mb-1.5">Promo Code</span>
              <code
                data-testid="revealed-code-text"
                className="block font-mono text-xl sm:text-2xl font-bold tracking-wider text-[#102438] select-all break-all"
              >
                {item.code}
              </code>
            </div>

            {copyFailed && (
              <p className="mt-2 text-xs text-[#B91C1C]">
                Could not copy automatically — select the code above to copy manually.
              </p>
            )}

            <div className="mt-5 flex flex-col gap-3">
              <button
                type="button"
                onClick={handleCopyCode}
                className="w-full min-h-12 px-5 py-3 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" />
                    Code Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0" />
                    Copy Code
                  </>
                )}
              </button>

              <a
                href={OFFICIAL_REDEEM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-11 px-5 py-2.5 rounded-xl bg-[#102438] hover:bg-[#1B3654] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102438]"
              >
                <ExternalLink className="w-4 h-4 shrink-0" />
                Redeem on Pokémon GO Web Store
              </a>
            </div>

            <div className="mt-5 pt-4 border-t border-[#E6EEF6] flex flex-wrap items-center justify-between gap-3 text-xs">
              <button
                type="button"
                onClick={() => onToggleRedeemed(item.id)}
                className="inline-flex items-center gap-2 font-medium text-[#354E66] hover:text-[#102438] cursor-pointer min-h-9"
              >
                <span
                  aria-hidden="true"
                  className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                    isRedeemed
                      ? 'bg-[#059669] border-[#059669] text-white'
                      : 'border-[#94A8BC] bg-white'
                  }`}
                >
                  {isRedeemed && <Check className="w-3 h-3" />}
                </span>
                {isRedeemed ? 'Marked as redeemed' : 'Mark as redeemed'}
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 font-medium text-[#0284C7] hover:text-[#0369A1] cursor-pointer min-h-9"
              >
                <Link2 className="w-3.5 h-3.5 shrink-0" />
                {copiedLink ? 'Share link copied' : 'Copy reveal link'}
              </button>
            </div>

            {item.notes && (
              <p className="mt-3 text-xs text-[#5E768E] leading-relaxed">{item.notes}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
