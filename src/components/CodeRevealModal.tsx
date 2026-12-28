import { useEffect, useState, useCallback, useRef, type CSSProperties, type MouseEvent } from 'react';
import { Check, Copy, ExternalLink, Link2, Lock, X } from 'lucide-react';
import {
  CLAIM_STORAGE_KEYS,
  CONTENT_LOCKER_URL,
  buildOfficialRedeemUrl,
  type PromoCodeItem,
} from '../data/codes';
import { getPokeballById } from '../data/pokeballs';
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

type RevealPhase = 'zooming' | 'explode' | 'redirect' | 'locker' | 'revealed';

const TABLET_OR_DESKTOP_MEDIA = '(min-width: 768px)';

const ZOOM_DURATION_MS = 1580;
const EXPLODE_DURATION_MS = 560;

const SHARD_VECTORS: Array<{ tx: string; ty: string; size: string }> = [
  { tx: '-190px', ty: '-170px', size: 'w-6 h-6' },
  { tx: '190px', ty: '-165px', size: 'w-7 h-7' },
  { tx: '-230px', ty: '10px', size: 'w-5 h-5' },
  { tx: '230px', ty: '-10px', size: 'w-6 h-6' },
  { tx: '-170px', ty: '185px', size: 'w-7 h-7' },
  { tx: '180px', ty: '175px', size: 'w-5 h-5' },
  { tx: '0px', ty: '-220px', size: 'w-6 h-6' },
  { tx: '0px', ty: '220px', size: 'w-6 h-6' },
];

function recordClaimStart() {
  try {
    window.localStorage.setItem(CLAIM_STORAGE_KEYS.startedAt, String(Date.now()));
  } catch {
    // Ignore private mode / quota errors
  }
}

function hasConfiguredLockerUrl(): boolean {
  const url = CONTENT_LOCKER_URL.trim();
  return /^https?:\/\//i.test(url);
}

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
  const [phase, setPhase] = useState<RevealPhase>('zooming');
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const ball = getPokeballById(ballId);
  const lockerActive = hasConfiguredLockerUrl();

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const finishSequence = useCallback(
    (targetItem: PromoCodeItem) => {
      if (hasConfiguredLockerUrl()) {
        recordClaimStart();
        setPhase('redirect');
        return;
      }
      onRevealed(targetItem.id);
      setPhase('revealed');
    },
    [onRevealed]
  );

  const handleContinueToUnlock = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      if (!hasConfiguredLockerUrl()) {
        return;
      }
      recordClaimStart();
      const isTabletOrDesktop =
        typeof window !== 'undefined' &&
        window.matchMedia?.(TABLET_OR_DESKTOP_MEDIA).matches;

      // PC & tablet (768px+): open the locker in an in-page window.
      // Mobile (<768px): allow the link to navigate directly for small screens.
      if (isTabletOrDesktop) {
        event.preventDefault();
        setIframeLoaded(false);
        setPhase('locker');
      }
    },
    []
  );

  const skipAnimation = useCallback(() => {
    if (!item) {
      return;
    }
    clearTimers();
    finishSequence(item);
  }, [clearTimers, finishSequence, item]);

  useEffect(() => {
    if (!item) {
      clearTimers();
      return;
    }

    recordClaimStart();
    setIframeLoaded(false);
    setCopiedCode(false);
    setCopiedLink(false);
    setCopyFailed(false);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      finishSequence(item);
      return;
    }

    setPhase('zooming');
    const explodeTimer = window.setTimeout(() => {
      setPhase('explode');
    }, ZOOM_DURATION_MS);

    const doneTimer = window.setTimeout(() => {
      finishSequence(item);
    }, ZOOM_DURATION_MS + EXPLODE_DURATION_MS);

    timersRef.current = [explodeTimer, doneTimer];

    return clearTimers;
  }, [item, clearTimers, finishSequence]);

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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#111111]/85 overflow-hidden"
      onClick={(e) => {
        if (e.target === e.currentTarget && (phase === 'revealed' || phase === 'redirect')) {
          onClose();
        }
      }}
    >
      {/* Full-viewport flat explosion flash */}
      {phase === 'explode' && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-40 pointer-events-none animate-explode-flash"
          style={{ backgroundColor: '#FFFFFF' }}
        />
      )}

      {phase === 'zooming' || phase === 'explode' ? (
        <div
          data-testid="pokeball-loader"
          className="relative z-50 flex flex-col items-center justify-center w-full h-full"
        >
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close animation"
            className="absolute top-5 right-5 w-11 h-11 rounded-full flex items-center justify-center border-2 border-[#111111] bg-white hover:bg-[#F4F4F5] text-[#111111] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="relative flex items-center justify-center w-64 h-64">
            {phase === 'explode' && (
              <>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border-8 animate-explode-ring-big"
                  style={{ borderColor: ball.topColor }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-6 rounded-full border-8 animate-explode-ring-big"
                  style={{ borderColor: ball.accentColor }}
                />
                {SHARD_VECTORS.map((shard, index) => (
                  <span
                    key={index}
                    aria-hidden="true"
                    className={`absolute rounded-full border-2 border-[#111111] animate-explode-shard ${shard.size}`}
                    style={
                      {
                        backgroundColor: index % 2 === 0 ? ball.topColor : ball.accentColor,
                        '--tx': shard.tx,
                        '--ty': shard.ty,
                      } as CSSProperties
                    }
                  />
                ))}
              </>
            )}

            {phase === 'zooming' && (
              <div className="animate-pokeball-zoom-explode">
                <PokeballGraphic size={156} ballId={ballId} isCharging />
              </div>
            )}
          </div>

          <h2
            id="reveal-modal-title"
            className="mt-10 font-display text-2xl sm:text-3xl font-bold text-white tracking-wide"
          >
            {phase === 'explode' ? 'BOOM!' : 'Claiming your code...'}
          </h2>

          <button
            type="button"
            onClick={skipAnimation}
            className="mt-6 px-5 py-2 rounded-full border-2 border-white bg-[#111111] text-xs font-semibold uppercase tracking-wider text-white hover:bg-white hover:text-[#111111] cursor-pointer whitespace-nowrap"
          >
            Skip animation
          </button>
        </div>
      ) : phase === 'redirect' ? (
        <div className="relative z-50 w-full max-w-md bg-white rounded-3xl border-2 border-[#111111] p-7 sm:p-8 text-center animate-reveal-pop">
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center border-2 border-[#111111] bg-white hover:bg-[#F4F4F5] text-[#111111] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="flex justify-center mb-4">
            <PokeballGraphic size={68} ballId={ballId} />
          </div>
          <h2
            id="reveal-modal-title"
            className="text-2xl font-bold text-[#111111] tracking-tight"
          >
            Complete Verification
          </h2>
          <p className="mt-2 text-sm text-[#3F3F46]">
            Complete the quick step to unlock all active promo codes.
          </p>

          {lockerActive && (
            <a
              href={CONTENT_LOCKER_URL.trim()}
              onClick={handleContinueToUnlock}
              className="mt-6 w-full min-h-12 px-6 py-3 rounded-full bg-[#111111] hover:bg-[#27272A] text-white border-2 border-[#111111] font-semibold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
            >
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              Continue to Unlock
            </a>
          )}
        </div>
      ) : phase === 'locker' ? (
        <div
          data-testid="locker-window"
          className="relative z-50 w-full max-w-4xl h-[min(86vh,780px)] bg-white rounded-3xl border-2 border-[#111111] overflow-hidden flex flex-col animate-reveal-pop"
        >
          <div className="h-14 px-4 sm:px-5 border-b-2 border-[#111111] bg-white flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <PokeballGraphic size={28} ballId={ballId} />
              <h2
                id="reveal-modal-title"
                className="font-display text-sm sm:text-base font-bold text-[#111111] truncate"
              >
                Unlock Promo Codes
              </h2>
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-[#111111] bg-[#F4F4F5] text-[10px] font-mono uppercase tracking-wider text-[#111111] shrink-0">
                <Lock className="w-2.5 h-2.5" aria-hidden="true" />
                Verification
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={CONTENT_LOCKER_URL.trim()}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 border-[#111111] bg-white hover:bg-[#F4F4F5] text-xs font-semibold text-[#111111] whitespace-nowrap transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                Open in new tab
              </a>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close verification window"
                className="w-9 h-9 rounded-full flex items-center justify-center border-2 border-[#111111] bg-white hover:bg-[#F4F4F5] text-[#111111] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="relative flex-1 min-h-0 bg-[#F4F4F5]">
            {!iframeLoaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#F4F4F5] z-0 px-6 text-center">
                <div className="animate-bounce">
                  <PokeballGraphic size={48} ballId={ballId} />
                </div>
                <p className="text-sm font-semibold text-[#111111]">
                  Loading verification window...
                </p>
                <p className="text-xs text-[#52525B] max-w-sm">
                  If it does not appear inside this frame, use &ldquo;Open in new tab&rdquo; above.
                </p>
              </div>
            )}
            <iframe
              src={CONTENT_LOCKER_URL.trim()}
              title="Content locker verification"
              onLoad={() => setIframeLoaded(true)}
              className="relative z-10 w-full h-full border-0 bg-white"
              allow="clipboard-write; fullscreen"
            />
          </div>
        </div>
      ) : (
        <div
          className="relative z-50 w-full max-w-md bg-white rounded-3xl border-2 border-[#111111] p-6 sm:p-8 text-center animate-reveal-pop"
          data-testid="revealed-code-panel"
        >
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close code reveal dialog"
            className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center border-2 border-[#111111] bg-white hover:bg-[#F4F4F5] text-[#111111] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="flex justify-center mb-4">
            <PokeballGraphic size={64} ballId={ballId} />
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

          <div className="mt-6 rounded-2xl bg-[#F4F4F5] border-2 border-[#111111] px-4 py-5">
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
              className="w-full min-h-12 px-5 py-2.5 rounded-full bg-[#111111] hover:bg-[#27272A] text-white border-2 border-[#111111] font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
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
              href={buildOfficialRedeemUrl(item.code)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-12 px-5 py-2.5 rounded-full bg-white hover:bg-[#F4F4F5] text-[#111111] border-2 border-[#111111] font-semibold text-sm flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              Redeem on Official Web Store
            </a>
          </div>

          <div className="mt-5 pt-4 border-t-2 border-[#111111]/15 flex flex-wrap items-center justify-between gap-3 text-xs">
            <button
              type="button"
              onClick={() => onToggleRedeemed(item.id)}
              className="inline-flex items-center gap-2 font-semibold text-[#111111] cursor-pointer min-h-9"
            >
              <span
                aria-hidden="true"
                className={`w-5 h-5 rounded-full border-2 border-[#111111] flex items-center justify-center ${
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
              className="inline-flex items-center gap-1.5 font-semibold text-[#111111] underline underline-offset-2 cursor-pointer min-h-9"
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
  );
}