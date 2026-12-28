import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowDownRight, ExternalLink, Search, X } from 'lucide-react';
import {
  CLAIM_STORAGE_KEYS,
  CLAIM_WINDOW_MS,
  OFFICIAL_REDEEM_URL,
  OWNER_PREVIEW_KEY,
  PROMO_CODES,
  type PromoCodeItem,
} from './data/codes';
import { POKEBALLS } from './data/pokeballs';
import {
  FILTER_OPTIONS,
  STORAGE_KEYS,
  addUniqueId,
  buildRevealShareUrl,
  computeCodeStats,
  filterPromoCodes,
  parseRevealParam,
  readStoredIdList,
  toggleIdInList,
  type FilterOption,
} from './utils/codes';
import { CodeRevealModal } from './components/CodeRevealModal';
import { FaqAccordion } from './components/FaqAccordion';
import { PokeballGraphic } from './components/PokeballGraphic';
import { DesktopPokemonCompanions, MobileCompanionStrip } from './components/PokemonCompanions';
import { PromoCodeCard } from './components/PromoCodeCard';
import { UnlockedCodesPage } from './components/UnlockedCodesPage';

const HOW_TO_STEPS = [
  {
    number: '01.',
    title: 'Claim the code',
    body: 'Tap Claim the Code above or select any reward card below to launch the Poké Ball explosion animation.',
  },
  {
    number: '02.',
    title: 'Complete verification',
    body: 'Finish the quick step to automatically unlock the full list of active promo codes.',
  },
  {
    number: '03.',
    title: 'Redeem in-game',
    body: 'Copy any code and open the official Pokémon GO Web Store link to deliver rewards directly to your account.',
  },
];

function isExternalReferrer(): boolean {
  try {
    if (!document.referrer) {
      return false;
    }
    const refUrl = new URL(document.referrer);
    return refUrl.origin !== window.location.origin;
  } catch {
    return false;
  }
}

function hasRecentClaimClick(): boolean {
  try {
    const raw = window.localStorage.getItem(CLAIM_STORAGE_KEYS.startedAt);
    if (!raw) {
      return false;
    }
    const timestamp = Number(raw);
    if (!Number.isFinite(timestamp)) {
      return false;
    }
    return Date.now() - timestamp <= CLAIM_WINDOW_MS;
  } catch {
    return false;
  }
}

function readUnlockedFlag(): boolean {
  try {
    return window.localStorage.getItem(CLAIM_STORAGE_KEYS.unlocked) === '1';
  } catch {
    return false;
  }
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRevealItem, setActiveRevealItem] = useState<PromoCodeItem | null>(null);
  const [copiedLinkId, setCopiedLinkId] = useState<string | null>(null);
  const [ballIndex, setBallIndex] = useState(0);
  const [prevBallIndex, setPrevBallIndex] = useState(0);
  const [showUnlockedView, setShowUnlockedView] = useState(false);
  const [isOwnerPreview, setIsOwnerPreview] = useState(false);

  const [revealedIds, setRevealedIds] = useState<string[]>(() =>
    readStoredIdList(typeof window !== 'undefined' ? window.localStorage : null, STORAGE_KEYS.revealedIds)
  );
  const [redeemedIds, setRedeemedIds] = useState<string[]>(() =>
    readStoredIdList(typeof window !== 'undefined' ? window.localStorage : null, STORAGE_KEYS.redeemedIds)
  );

  // Persist user progress locally for instant loads without sign-in overhead
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.revealedIds, JSON.stringify(revealedIds));
    } catch {
      // Ignore quota or private mode failures
    }
  }, [revealedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.redeemedIds, JSON.stringify(redeemedIds));
    } catch {
      // Ignore quota or private mode failures
    }
  }, [redeemedIds]);

  // Verify OGAds redirect (?unlocked=1), owner private bridge (?preview=KEY), or ?reveal=CODE
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const previewParam = params.get('preview');
    const unlockedParam = params.get('unlocked');

    // 1. Private owner bridge bypass (strips secret key from URL immediately)
    if (previewParam && previewParam === OWNER_PREVIEW_KEY) {
      setIsOwnerPreview(true);
      setShowUnlockedView(true);
      params.delete('preview');
      const nextSearch = params.toString();
      window.history.replaceState(
        {},
        '',
        `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`
      );
      return;
    }

    // 2. OGAds post-completion redirect gate
    if (unlockedParam === '1') {
      const allowed =
        readUnlockedFlag() || hasRecentClaimClick() || isExternalReferrer();

      params.delete('unlocked');
      const nextSearch = params.toString();
      window.history.replaceState(
        {},
        '',
        `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`
      );

      if (allowed) {
        try {
          window.localStorage.setItem(CLAIM_STORAGE_KEYS.unlocked, '1');
        } catch {
          // Ignore storage error
        }
        setShowUnlockedView(true);
      } else {
        setShowUnlockedView(false);
      }
      return;
    }

    // 3. Support direct shareable reveal links (?reveal=CODE)
    const deepLinked = parseRevealParam(window.location.search, PROMO_CODES);
    if (deepLinked) {
      setActiveRevealItem(deepLinked);
    }
  }, []);

  // Cycle smoothly through all 28 core-series Poké Balls every 2 seconds
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      return;
    }

    let current = 0;
    const timer = window.setInterval(() => {
      const next = (current + 1) % POKEBALLS.length;
      setPrevBallIndex(current);
      setBallIndex(next);
      current = next;
    }, 2000);

    return () => window.clearInterval(timer);
  }, []);

  const prevBall = POKEBALLS[prevBallIndex];
  const activeBall = POKEBALLS[ballIndex];

  const featuredCode = useMemo(
    () => PROMO_CODES.find((c) => c.featured) ?? PROMO_CODES[0],
    []
  );

  const filteredCodes = useMemo(
    () => filterPromoCodes(PROMO_CODES, selectedCategory, searchQuery),
    [selectedCategory, searchQuery]
  );

  const stats = useMemo(
    () => computeCodeStats(PROMO_CODES, revealedIds, redeemedIds),
    [revealedIds, redeemedIds]
  );

  const handleMarkRevealed = useCallback((id: string) => {
    setRevealedIds((prev) => addUniqueId(prev, id));
  }, []);

  const handleToggleRedeemed = useCallback((id: string) => {
    setRedeemedIds((prev) => toggleIdInList(prev, id));
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveRevealItem(null);
    if (window.location.search.includes('reveal=')) {
      const cleanUrl = `${window.location.pathname}${window.location.hash}`;
      window.history.replaceState({}, '', cleanUrl);
    }
  }, []);

  const handleCopyShareLink = useCallback(async (item: PromoCodeItem) => {
    const shareUrl = buildRevealShareUrl(
      window.location.origin,
      window.location.pathname,
      item.code
    );
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const area = document.createElement('textarea');
        area.value = shareUrl;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
      }
      setCopiedLinkId(item.id);
      window.setTimeout(() => {
        setCopiedLinkId((current) => (current === item.id ? null : current));
      }, 2000);
    } catch {
      // Clipboard blocked in restricted context
    }
  }, []);

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  const hasUnlockedAccess = showUnlockedView || isOwnerPreview;

  return (
    <div className="min-h-screen text-[#111111] relative overflow-x-clip">
      {/* Synchronized flat animated split-color Poké Ball background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none flex flex-col transform-gpu overflow-hidden"
      >
        <div
          className="flex-1 split-ball-half"
          style={{ backgroundColor: activeBall.bgTop }}
        />
        <div
          className="relative h-4 sm:h-5 split-ball-half border-y-2 border-[#111111]"
          style={{ backgroundColor: activeBall.bgBand }}
        >
          <div
            key={`wipe-${activeBall.id}`}
            className="absolute inset-0 animate-split-seam-wipe"
            style={{ backgroundColor: activeBall.accentColor }}
          />
        </div>
        <div
          className="flex-1 split-ball-half"
          style={{ backgroundColor: activeBall.bgBottom }}
        />

        {/* Flat geometric Poké Ball center ring synchronized to the 2s switch */}
        <div className="fixed inset-0 flex items-center justify-center pointer-events-none">
          <div
            key={`ring-${activeBall.id}`}
            className="w-[min(82vw,760px)] h-[min(82vw,760px)] rounded-full border-[18px] sm:border-[24px] flex items-center justify-center animate-bg-ring-pulse"
            style={{ borderColor: activeBall.bgBand }}
          >
            <div
              className="w-[28%] h-[28%] rounded-full border-[10px] sm:border-[14px]"
              style={{
                borderColor: activeBall.bgBand,
                backgroundColor: activeBall.accentColor,
              }}
            />
          </div>
        </div>
      </div>

      {/* Large nameless animated Pokémon in outer desktop margins */}
      <DesktopPokemonCompanions />

      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-30 bg-white border-b-2 border-[#111111]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={() => setShowUnlockedView(false)}
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#111111] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] rounded-full"
          >
            Gocodes
          </a>

          {!hasUnlockedAccess && (
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#52525B]"
            >
              <a href="#overview" className="hover:text-[#111111] whitespace-nowrap shrink-0">
                Overview
              </a>
              <a href="#codes" className="hover:text-[#111111] whitespace-nowrap shrink-0">
                Promo Codes
              </a>
              <a href="#guide" className="hover:text-[#111111] whitespace-nowrap shrink-0">
                How to Redeem
              </a>
              <a href="#faq" className="hover:text-[#111111] whitespace-nowrap shrink-0">
                FAQ
              </a>
            </nav>
          )}

          <div className="flex items-center gap-2 shrink-0">
            {hasUnlockedAccess ? (
              <button
                type="button"
                onClick={() => setShowUnlockedView(false)}
                className="min-h-10 px-5 py-2 rounded-full bg-[#111111] hover:bg-[#27272A] text-white border-2 border-[#111111] text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0"
              >
                Main Page
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setActiveRevealItem(featuredCode)}
                className="min-h-10 px-5 py-2 rounded-full bg-[#111111] hover:bg-[#27272A] text-white border-2 border-[#111111] text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                Claim Code
              </button>
            )}
          </div>
        </div>
      </header>

      <main id="top" className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {showUnlockedView ? (
          <UnlockedCodesPage
            codes={PROMO_CODES}
            redeemedIds={redeemedIds}
            isOwnerPreview={isOwnerPreview}
            onToggleRedeemed={handleToggleRedeemed}
            onBackToMain={() => setShowUnlockedView(false)}
            onExitPreview={() => {
              setIsOwnerPreview(false);
              setShowUnlockedView(false);
            }}
          />
        ) : (
          <>
            {/* Centered Editorial Hero */}
            <section
              id="overview"
              className="bg-white rounded-3xl border-2 border-[#111111] px-6 py-10 sm:px-12 sm:py-14"
            >
              <div className="flex flex-col items-center text-center gap-6">
                <div className="order-2 flex flex-col items-center max-w-2xl">
                  <h1 className="pokemon-title animate-hero-title text-[clamp(2.1rem,5vw,3.5rem)] leading-[1.08]">
                    Pokémon GO Promo Codes
                  </h1>

                  <p className="mt-4 text-base sm:text-lg font-medium text-[#3F3F46] leading-relaxed max-w-xl">
                    Verified codes for official Pokémon GO Web Store redemption on Android and iOS.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveRevealItem(featuredCode)}
                      className="animate-claim-pop min-h-12 px-8 py-3 rounded-full bg-[#DC2626] hover:bg-[#B91C1C] text-white border-2 border-[#111111] text-base font-bold cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                    >
                      Claim the Code
                    </button>
                    <a
                      href="#codes"
                      className="inline-flex items-center gap-1.5 min-h-12 px-6 py-3 rounded-full bg-white hover:bg-[#F4F4F5] text-[#111111] border-2 border-[#111111] text-sm font-bold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                    >
                      Browse all codes
                      <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Cycling 28-Ball Full-Circle Emblem (seamless crossfade) */}
                <div className="order-1 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => setActiveRevealItem(featuredCode)}
                    aria-label={`Claim the code for ${featuredCode.title}`}
                    className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden p-0 bg-white cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <PokeballGraphic
                        size={208}
                        ballId={prevBall.id}
                        className="w-[109.1%] h-[109.1%] max-w-none shrink-0"
                      />
                    </div>
                    <div
                      key={activeBall.id}
                      aria-hidden="true"
                      className={`absolute inset-0 flex items-center justify-center ${
                        prevBallIndex !== ballIndex ? 'animate-pokeball-crossfade-in' : ''
                      }`}
                    >
                      <PokeballGraphic
                        size={208}
                        ballId={activeBall.id}
                        className="w-[109.1%] h-[109.1%] max-w-none shrink-0"
                      />
                    </div>
                  </button>
                </div>
              </div>

              {/* Mobile/tablet companion showcase */}
              <MobileCompanionStrip />

              {/* Clean 3-column summary strip */}
              <div className="mt-10 pt-6 border-t-2 border-[#111111] grid grid-cols-3 gap-4 sm:gap-8 text-center">
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#111111] tabular-nums">
                    {stats.total}
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#52525B]">Available</p>
                </div>
                <div className="border-x-2 border-[#111111]/15 px-2">
                  <p
                    data-testid="revealed-count"
                    className="font-display text-2xl sm:text-3xl font-bold text-[#111111] tabular-nums"
                  >
                    {stats.revealed}
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#52525B]">Claimed</p>
                </div>
                <div>
                  <p
                    data-testid="redeemed-count"
                    className="font-display text-2xl sm:text-3xl font-bold text-[#111111] tabular-nums"
                  >
                    {stats.redeemed}
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#52525B]">Redeemed</p>
                </div>
              </div>
            </section>

            {/* Active Promo Codes List */}
            <section
              id="codes"
              className="mt-8 bg-white rounded-3xl border-2 border-[#111111] px-6 py-8 sm:px-10 sm:py-10 scroll-mt-20"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b-2 border-[#111111]">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                    Active Promo Codes
                  </h2>
                  <p className="mt-1 text-sm text-[#3F3F46]">
                    Tap Claim Code on any card to unlock all active drops.
                  </p>
                </div>

                <div className="relative w-full md:w-64 shrink-0">
                  <label htmlFor="code-search" className="sr-only">
                    Search promo codes
                  </label>
                  <Search
                    className="w-4 h-4 text-[#52525B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="code-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search codes..."
                    className="w-full min-h-11 pl-10 pr-9 py-2 rounded-full bg-white border-2 border-[#111111] text-sm text-[#111111] placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#111111]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-[#111111] hover:bg-[#F4F4F5] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              {/* Interactive category filter pills */}
              <div
                role="tablist"
                aria-label="Filter promo codes by reward type"
                className="mt-5 flex items-center gap-2 overflow-x-auto pb-1"
              >
                {FILTER_OPTIONS.map((option) => {
                  const isActive = selectedCategory === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(option)}
                      className={`min-h-10 px-5 py-2 rounded-full border-2 text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                        isActive
                          ? 'bg-[#111111] text-white border-[#111111]'
                          : 'bg-white text-[#111111] border-[#111111]/30 hover:border-[#111111]'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {/* Cards grid or empty state */}
              {filteredCodes.length > 0 ? (
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredCodes.map((item) => (
                    <PromoCodeCard
                      key={item.id}
                      item={item}
                      isRevealed={revealedIds.includes(item.id)}
                      isRedeemed={redeemedIds.includes(item.id)}
                      isLinkCopied={copiedLinkId === item.id}
                      onOpenReveal={setActiveRevealItem}
                      onCopyShareLink={handleCopyShareLink}
                    />
                  ))}
                </div>
              ) : (
                <div className="mt-6 rounded-3xl border-2 border-[#111111] bg-[#F4F4F5] px-6 py-12 text-center">
                  <p className="text-base font-bold text-[#111111]">
                    No records found.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="mt-4 min-h-10 px-6 py-2 rounded-full bg-[#111111] hover:bg-[#27272A] text-white border-2 border-[#111111] text-sm font-semibold cursor-pointer"
                  >
                    Reset filters
                  </button>
                </div>
              )}
            </section>

            {/* How to Redeem Guide */}
            <section
              id="guide"
              className="mt-8 bg-white rounded-3xl border-2 border-[#111111] px-6 py-8 sm:px-10 sm:py-10 scroll-mt-20"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                    How to Redeem
                  </h2>
                  <p className="mt-1 text-sm text-[#3F3F46]">
                    Android and iOS redemption runs through the official Web Store portal.
                  </p>
                </div>
                <a
                  href={OFFICIAL_REDEEM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#111111] underline underline-offset-2 whitespace-nowrap shrink-0"
                >
                  Official redeem page
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 pt-6 border-t-2 border-[#111111]">
                {HOW_TO_STEPS.map((step) => (
                  <div key={step.number}>
                    <h3 className="font-display text-lg font-bold text-[#111111]">
                      <span className="font-mono mr-1.5 tabular-nums">{step.number}</span>{' '}
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#3F3F46] leading-relaxed">{step.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQ Section */}
            <section
              id="faq"
              className="mt-8 bg-white rounded-3xl border-2 border-[#111111] px-6 py-8 sm:px-10 sm:py-10 scroll-mt-20"
            >
              <div className="mb-8 max-w-2xl">
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                  Frequently Asked Questions
                </h2>
                <p className="mt-1 text-sm text-[#3F3F46]">
                  Redemption instructions and account verification notes.
                </p>
              </div>

              <FaqAccordion />
            </section>
          </>
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-20 border-t-2 border-[#111111] bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-[#52525B]">
          <div>
            <p className="font-display font-bold text-[#111111] text-base">Gocodes</p>
            <p className="mt-1 max-w-md leading-relaxed">
              Independent fan-built code reveal page. Pokémon GO and character names are trademarks
              of Nintendo, Niantic, and The Pokémon Company.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 shrink-0 font-semibold text-[#111111]">
            <a href="#overview" className="hover:underline underline-offset-2">
              Overview
            </a>
            <a href="#codes" className="hover:underline underline-offset-2">
              Promo Codes
            </a>
            <a href="#faq" className="hover:underline underline-offset-2">
              FAQ
            </a>
            <a
              href={OFFICIAL_REDEEM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline underline-offset-2"
            >
              Web Store
            </a>
          </div>
        </div>
      </footer>

      {/* Zoom-to-Explode Poké Ball & Content Locker Modal */}
      <CodeRevealModal
        item={activeRevealItem}
        ballId={activeBall.id}
        isRedeemed={activeRevealItem ? redeemedIds.includes(activeRevealItem.id) : false}
        onClose={handleCloseModal}
        onRevealed={handleMarkRevealed}
        onToggleRedeemed={handleToggleRedeemed}
      />
    </div>
  );
}