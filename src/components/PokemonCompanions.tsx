import { useState } from 'react';
import { COMPANION_POKEMON, type CompanionPokemon } from '../data/codes';

function CompanionFigure({ pokemon, compact = false }: { pokemon: CompanionPokemon; compact?: boolean }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`flex flex-col items-center select-none ${compact ? 'w-16 sm:w-20 shrink-0' : pokemon.sizeClass}`}
    >
      <div className={`${pokemon.animationClass} w-full flex items-center justify-center`}>
        {!failed ? (
          <img
            src={pokemon.imageUrl}
            alt={pokemon.alt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-auto object-contain mascot-blend pointer-events-none"
          />
        ) : (
          <div
            className="w-full aspect-square rounded-full flex items-center justify-center text-xs font-semibold text-white"
            style={{ backgroundColor: pokemon.accentColor }}
          >
            {pokemon.name}
          </div>
        )}
      </div>
      {!compact && (
        <>
          <div
            className="h-2 w-1/2 rounded-full bg-[#102438]/20 blur-[3px] -mt-1 animate-companion-shadow"
            aria-hidden="true"
          />
          <span className="mt-1.5 text-[11px] font-medium text-[#5E768E]">{pokemon.name}</span>
        </>
      )}
      {compact && (
        <span className="mt-1 text-[11px] font-medium text-[#4D647A]">{pokemon.name}</span>
      )}
    </div>
  );
}

/**
 * Floating animated Pokémon companions positioned safely in the left & right
 * margins beside the main content on wide desktop screens (never overlapping text).
 * Note: keep no z-index / isolation on the fixed containers so mix-blend-mode: multiply
 * blends directly with the daylight sky canvas behind them.
 */
export function DesktopPokemonCompanions() {
  const leftTeam = COMPANION_POKEMON.filter((p) => p.side === 'left');
  const rightTeam = COMPANION_POKEMON.filter((p) => p.side === 'right');

  return (
    <>
      <div
        aria-hidden="true"
        className="hidden xl:flex fixed inset-y-0 left-3 2xl:left-8 w-36 2xl:w-44 pointer-events-none mascot-blend flex-col justify-between py-24 items-center"
      >
        {leftTeam.map((pokemon) => (
          <CompanionFigure key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>

      <div
        aria-hidden="true"
        className="hidden xl:flex fixed inset-y-0 right-3 2xl:right-8 w-36 2xl:w-44 pointer-events-none mascot-blend flex-col justify-around py-28 items-center"
      >
        {rightTeam.map((pokemon) => (
          <CompanionFigure key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>
    </>
  );
}

/**
 * Compact responsive companion showcase for mobile and tablet screens where
 * desktop side margins are not available.
 */
export function MobileCompanionStrip() {
  return (
    <div
      className="xl:hidden mt-8 pt-6 border-t border-[#DCE7F2]/80 mascot-blend"
      aria-label="Featured Pokémon companions"
    >
      <div className="flex items-end justify-between sm:justify-center gap-2 sm:gap-6 overflow-x-auto pb-1">
        {COMPANION_POKEMON.map((pokemon) => (
          <CompanionFigure key={pokemon.id} pokemon={pokemon} compact />
        ))}
      </div>
    </div>
  );
}
