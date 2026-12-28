import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowDownRight, ExternalLink, Search, X } from 'lucide-react';
import { OFFICIAL_REDEEM_URL, PROMO_CODES, type PromoCodeItem } from './data/codes';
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

const HOW_TO_STEPS = [
  {
    number: '01.',
    title: 'Tap a code link',
    body: 'Choose any reward drop below to trigger the Pokéball loading animation and reveal your exact promo code.',
  },
  {
    number: '02.',
    title: 'Sign in on the Web Store',
    body: 'Copy the code and open the official Pokémon GO Web Store offer redemption page with your linked Trainer account.',
  },
  {
    number: '03.',
    title: 'Claim rewards in-game',
    body: 'Submit the code once per account. Items, avatar gear, or Timed Research tickets arrive in your bag within minutes.',
  },
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRevealItem, setActiveRevealItem] = useState<PromoCodeItem | null>(null);
  const [copiedLinkId, setCopiedLinkId] = useState<string | null>(null);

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

  // Support shareable direct Pokéball reveal links (?reveal=CODE)
  useEffect(() => {
    const deepLinked = parseRevealParam(window.location.search, PROMO_CODES);
    if (deepLinked) {
      setActiveRevealItem(deepLinked);
    }
  }, []);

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

  return (
    <div className="min-h-screen pogo-sky-canvas text-[#102438] relative overflow-x-clip">
      {/* Animated Pokémon companions beside the page on desktop */}
      <DesktopPokemonCompanions />

      {/* Sticky Top Bar (compact height well within 15% mobile cap) */}
      <header className="sticky top-0 z-30 bg-[#F4F8FC]/95 border-b border-[#DCE7F2]/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#102438] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] rounded"
          >
            GoCode Vault
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#4D647A]"
          >
            <a
              href="#overview"
              className="hover:text-[#102438] transition-colors whitespace-nowrap shrink-0"
            >
              Overview
            </a>
            <a
              href="#codes"
              className="hover:text-[#102438] transition-colors whitespace-nowrap shrink-0"
            >
              Promo Codes
            </a>
            <a
              href="#guide"
              className="hover:text-[#102438] transition-colors whitespace-nowrap shrink-0"
            >
              How to Redeem
            </a>
            <a
              href="#faq"
              className="hover:text-[#102438] transition-colors whitespace-nowrap shrink-0"
            >
              FAQ
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setActiveRevealItem(featuredCode)}
              className="min-h-10 px-4 py-2 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
            >
              Reveal Code
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 pb-20">
        {/* Hero & Full Description of Pokémon GO Promo Codes */}
        <section id="overview" className="pt-10 sm:pt-16 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1.28fr_0.72fr] gap-10 lg:gap-12 items-center">
            <div>
              <p className="text-sm font-medium text-[#0284C7] mb-3">
                Pokémon GO Promo Codes <span aria-hidden="true">·</span> Updated Dec 2026
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#102438] max-w-xl">
                Reveal Pokémon GO codes with one tap.
              </h1>

              <p className="mt-5 text-base sm:text-[17px] text-[#3B5268] leading-relaxed max-w-2xl">
                Pokémon GO promo codes are official alphanumeric rewards released during live
                events, Community Days, global championships, and partner collaborations. Redeeming
                them unlocks free in-game bundles such as Poké Balls, Incense, Star Pieces,
                Incubators, Raid Energy, avatar outfits, and exclusive Timed Research tickets.
              </p>

              <p className="mt-3 text-sm sm:text-base text-[#4D647A] leading-relaxed max-w-2xl">
                Click any code link below to launch a quick Pokéball reveal animation, copy the
                exact code immediately, and redeem it safely on the official Pokémon GO Web Store
                from either Android or iOS.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setActiveRevealItem(featuredCode)}
                  className="min-h-12 px-6 py-3 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer whitespace-nowrap shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
                >
                  Reveal Featured Code
                </button>
                <a
                  href="#codes"
                  className="inline-flex items-center gap-1.5 min-h-11 px-2 text-sm font-semibold text-[#102438] hover:text-[#0284C7] transition-colors whitespace-nowrap"
                >
                  Browse all drops
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Interactive Pokéball Focal Anchor */}
            <div className="flex flex-col items-center justify-center">
              <button
                type="button"
                onClick={() => setActiveRevealItem(featuredCode)}
                aria-label={`Click Pokéball to reveal featured code ${featuredCode.title}`}
                className="group relative flex flex-col items-center justify-center w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-white/80 border border-[#DCE7F2] pokestop-grid shadow-[0_14px_40px_rgba(2,132,199,0.12)] hover:border-[#0EA5E9] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0284C7]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-5 rounded-full border border-dashed border-[#0EA5E9]/35"
                />
                <div className="animate-pokeball-float group-hover:scale-105 transition-transform duration-200">
                  <PokeballGraphic size={140} />
                </div>
                <span className="mt-2 text-xs font-semibold text-[#3B5268] group-hover:text-[#0284C7] transition-colors">
                  Tap Pokéball to reveal
                </span>
              </button>
            </div>
          </div>

          {/* Mobile/tablet companion showcase */}
          <MobileCompanionStrip />

          {/* Clean full-width progress summary strip */}
          <div className="mt-10 pt-6 border-t border-[#DCE7F2] grid grid-cols-3 gap-4 sm:gap-8">
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#102438] tabular-nums">
                {stats.total}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-[#4D647A]">Available codes</p>
            </div>
            <div>
              <p
                data-testid="revealed-count"
                className="font-display text-2xl sm:text-3xl font-bold text-[#0284C7] tabular-nums"
              >
                {stats.revealed}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-[#4D647A]">Revealed by you</p>
            </div>
            <div>
              <p
                data-testid="redeemed-count"
                className="font-display text-2xl sm:text-3xl font-bold text-[#047857] tabular-nums"
              >
                {stats.redeemed}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-[#4D647A]">Marked redeemed</p>
            </div>
          </div>
        </section>

        {/* Active Promo Codes List */}
        <section id="codes" className="pt-10 sm:pt-14 scroll-mt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#DCE7F2]">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#102438]">
                Active Promo Codes
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#4D647A]">
                Select any drop to play the Pokéball reveal animation and unlock its code.
              </p>
            </div>

            <div className="relative w-full md:w-64 shrink-0">
              <label htmlFor="code-search" className="sr-only">
                Search promo codes
              </label>
              <Search
                className="w-4 h-4 text-[#6B8299] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="code-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search rewards..."
                className="w-full min-h-11 pl-10 pr-9 py-2 rounded-xl bg-white border border-[#DCE7F2] text-sm text-[#102438] placeholder:text-[#7A91A8] focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full text-[#6B8299] hover:text-[#102438] hover:bg-[#EEF4FA] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Interactive category filter buttons */}
          <div
            role="tablist"
            aria-label="Filter promo codes by reward type"
            className="mt-5 flex items-center gap-1.5 overflow-x-auto pb-1"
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
                  className={`min-h-10 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] ${
                    isActive
                      ? 'bg-[#102438] text-white'
                      : 'bg-white text-[#4D647A] border border-[#DCE7F2] hover:text-[#102438] hover:border-[#B6CBE0]'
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
            <div className="mt-6 rounded-2xl border border-dashed border-[#C7D8E8] bg-white/70 px-6 py-12 text-center">
              <p className="text-base font-semibold text-[#102438]">
                No promo codes match your filter
              </p>
              <p className="mt-1.5 text-sm text-[#4D647A]">
                Try a different reward category or clear your search term.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-4 min-h-10 px-5 py-2 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </section>

        {/* How to Redeem Guide */}
        <section id="guide" className="pt-16 sm:pt-20 scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#102438]">
                How to Redeem
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#4D647A]">
                Redemption works the same way on Android and iOS through the web portal.
              </p>
            </div>
            <a
              href={OFFICIAL_REDEEM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] whitespace-nowrap shrink-0"
            >
              Open official redeem page
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 pt-6 border-t border-[#DCE7F2]">
            {HOW_TO_STEPS.map((step) => (
              <div key={step.number}>
                <h3 className="font-display text-lg font-bold text-[#102438]">
                  <span className="text-[#0284C7] mr-1.5 tabular-nums">{step.number}</span>{' '}
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[#4D647A] leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ Section at the Bottom */}
        <section id="faq" className="pt-16 sm:pt-20 scroll-mt-20">
          <div className="mb-8 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#102438]">
              Frequently Asked Questions
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-[#4D647A]">
              Everything you need to know about revealing, copying, and redeeming Pokémon GO codes.
            </p>
          </div>

          <FaqAccordion />
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-20 border-t border-[#DCE7F2] bg-white/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-[#5E768E]">
          <div>
            <p className="font-display font-bold text-[#102438] text-sm">GoCode Vault</p>
            <p className="mt-1 max-w-md leading-relaxed">
              Independent fan-built code reveal page. Pokémon GO and character names are trademarks
              of Nintendo, Niantic, and The Pokémon Company.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <a href="#overview" className="hover:text-[#102438] transition-colors">
              Overview
            </a>
            <a href="#codes" className="hover:text-[#102438] transition-colors">
              Promo Codes
            </a>
            <a href="#faq" className="hover:text-[#102438] transition-colors">
              FAQ
            </a>
            <a
              href={OFFICIAL_REDEEM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0284C7] transition-colors"
            >
              Web Store
            </a>
          </div>
        </div>
      </footer>

      {/* Pokéball Loading & Code Reveal Modal */}
      <CodeRevealModal
        item={activeRevealItem}
        isRedeemed={activeRevealItem ? redeemedIds.includes(activeRevealItem.id) : false}
        onClose={handleCloseModal}
        onRevealed={handleMarkRevealed}
        onToggleRedeemed={handleToggleRedeemed}
      />
    </div>
  );
}
