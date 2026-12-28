import { useState } from 'react';
import { COMPANION_POKEMON, type CompanionPokemon } from '../data/codes';

function CompanionFigure({
  pokemon,
  compact = false,
}: {
  pokemon: CompanionPokemon;
  compact?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`flex flex-col items-center select-none ${
        compact ? 'w-16 shrink-0' : 'w-24 2xl:w-28'
      }`}
    >
      <div
        className={`${pokemon.animationClass} w-full aspect-square bg-white border border-[#111111] p-1.5 flex items-center justify-center`}
      >
        {!failed ? (
          <img
            src={pokemon.imageUrl}
            alt={pokemon.alt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-contain pointer-events-none"
          />
        ) : (
          <span className="text-[11px] font-semibold text-[#111111] text-center leading-tight">
            {pokemon.name}
          </span>
        )}
      </div>
      <span
        className={`mt-1.5 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide border border-[#111111] bg-white text-[#111111] whitespace-nowrap ${
          compact ? 'text-[9px]' : ''
        }`}
      >
        {pokemon.name}
      </span>
    </div>
  );
}

/**
 * Animated companions anchored strictly inside the outer left and right
 * desktop margins on an isolated stacking layer so they never overlap text.
 */
export function DesktopPokemonCompanions() {
  const leftTeam = COMPANION_POKEMON.filter((p) => p.side === 'left');
  const rightTeam = COMPANION_POKEMON.filter((p) => p.side === 'right');

  return (
    <>
      <aside
        aria-hidden="true"
        className="hidden xl:flex fixed inset-y-0 left-4 2xl:left-8 w-28 2xl:w-32 z-10 pointer-events-none flex-col justify-evenly pt-16 items-center"
      >
        {leftTeam.map((pokemon) => (
          <CompanionFigure key={pokemon.id} pokemon={pokemon} />
        ))}
      </aside>

      <aside
        aria-hidden="true"
        className="hidden xl:flex fixed inset-y-0 right-4 2xl:right-8 w-28 2xl:w-32 z-10 pointer-events-none flex-col justify-evenly pt-16 items-center"
      >
        {rightTeam.map((pokemon) => (
          <CompanionFigure key={pokemon.id} pokemon={pokemon} />
        ))}
      </aside>
    </>
  );
}

/**
 * Compact companion row for mobile and tablet screens where side margins
 * are unavailable.
 */
export function MobileCompanionStrip() {
  return (
    <div
      className="xl:hidden mt-8 pt-6 border-t border-[#111111]/15"
      aria-label="Pokémon companions"
    >
      <div className="flex items-start justify-start sm:justify-center gap-3 sm:gap-5 overflow-x-auto pb-1">
        {COMPANION_POKEMON.map((pokemon) => (
          <CompanionFigure key={pokemon.id} pokemon={pokemon} compact />
        ))}
      </div>
    </div>
  );
}