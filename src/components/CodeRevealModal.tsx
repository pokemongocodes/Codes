import { useEffect, useState, useCallback, useRef } from 'react';
import { Check, Copy, ExternalLink, Link2, X } from 'lucide-react';
import { OFFICIAL_REDEEM_URL, type PromoCodeItem } from '../data/codes';
import { buildRevealShareUrl } from '../utils/codes';
import { PokeballGraphic } from './PokeballGraphic';

interface CodeRevealModalProps {
  item: PromoCodeItem | null;
  ballId?: string;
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
  ballId = 'poke',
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111111]/80"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-md bg-white border border-[#111111] p-6 sm:p-8 text-center">
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close code reveal dialog"
          className="absolute top-3 right-3 z-10 w-10 h-10 flex items-center justify-center border border-[#111111] bg-white hover:bg-[#F4F4F5] text-[#111111] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {phase !== 'revealed' ? (
          <div className="py-8 flex flex-col items-center justify-center" data-testid="pokeball-loader">
            <div className="relative flex items-center justify-center h-36 w-36 mb-5">
              {phase === 'burst' && (
                <div className="absolute inset-4 rounded-full border-2 border-[#111111] animate-burst-ring" />
              )}
              <div
                className={
                  phase === 'loading'
                    ? 'animate-pokeball-shake'
                    : 'transition-opacity duration-200 opacity-0'
                }
              >
                <PokeballGraphic size={112} ballId={ballId} isCharging={phase === 'loading'} />
              </div>
            </div>

            <h2
              id="reveal-modal-title"
              className="text-xl font-bold text-[#111111] tracking-tight"
            >
              {phase === 'burst' ? 'Ready.' : 'Loading code...'}
            </h2>
            <p className="mt-2 text-sm text-[#52525B] max-w-xs">
              Preparing <span className="font-semibold text-[#111111]">{item.title}</span>.
            </p>

            <button
              type="button"
              onClick={revealImmediately}
              className="mt-6 px-4 py-2 border border-[#111111]/30 text-xs font-mono uppercase tracking-wide text-[#111111] hover:border-[#111111] cursor-pointer whitespace-nowrap"
            >
              Skip animation
            </button>
          </div>
        ) : (
          <div className="animate-reveal-pop pt-2" data-testid="revealed-code-panel">
            <div className="flex justify-center mb-4">
              <PokeballGraphic size={56} ballId={ballId} />
            </div>

            <p className="text-xs font-mono uppercase tracking-wide text-[#52525B]">
              {item.category} <span aria-hidden="true">/</span> {item.availability}
            </p>
            <h2
              id="reveal-modal-title"
              className="mt-1.5 text-2xl font-bold text-[#111111] tracking-tight"
            >
              {item.title}
            </h2>
            <p className="mt-2 text-sm text-[#3F3F46]">{item.rewardSummary}</p>

            <div className="mt-6 bg-[#F4F4F5] border border-[#111111] px-4 py-5">
              <span className="block text-xs font-mono uppercase tracking-wide text-[#52525B] mb-1.5">
                Promo Code
              </span>
              <code
                data-testid="revealed-code-text"
                className="block font-mono text-xl sm:text-2xl font-bold tracking-wider text-[#111111] select-all break-all"
              >
                {item.code}
              </code>
            </div>

            {copyFailed && (
              <p className="mt-2 text-xs text-[#DC2626]">
                Automatic copy unavailable. Select the code above to copy manually.
              </p>
            )}

            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleCopyCode}
                className="w-full min-h-11 px-5 py-2.5 bg-[#111111] hover:bg-[#27272A] text-white border border-[#111111] font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Code Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Copy Code
                  </>
                )}
              </button>

              <a
                href={OFFICIAL_REDEEM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-11 px-5 py-2.5 bg-white hover:bg-[#F4F4F5] text-[#111111] border border-[#111111] font-semibold text-sm flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                Redeem on Official Web Store
              </a>
            </div>

            <div className="mt-5 pt-4 border-t border-[#111111]/15 flex flex-wrap items-center justify-between gap-3 text-xs">
              <button
                type="button"
                onClick={() => onToggleRedeemed(item.id)}
                className="inline-flex items-center gap-2 font-medium text-[#111111] cursor-pointer min-h-9"
              >
                <span
                  aria-hidden="true"
                  className={`w-4 h-4 border border-[#111111] flex items-center justify-center ${
                    isRedeemed ? 'bg-[#111111] text-white' : 'bg-white'
                  }`}
                >
                  {isRedeemed && <Check className="w-3 h-3" />}
                </span>
                {isRedeemed ? 'Marked as redeemed' : 'Mark as redeemed'}
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 font-medium text-[#111111] underline underline-offset-2 cursor-pointer min-h-9"
              >
                <Link2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {copiedLink ? 'Link copied' : 'Copy reveal link'}
              </button>
            </div>

            {item.notes && (
              <p className="mt-3 text-xs text-[#52525B] leading-relaxed">{item.notes}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}