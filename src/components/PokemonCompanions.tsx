import { useState } from 'react';
import { COMPANION_POKEMON, type CompanionPokemon } from '../data/codes';

function CompanionFigure({
  pokemon,
  compact = false,
}: {
  pokemon: CompanionPokemon;
  compact?: boolean;
}) {
  const [stage, setStage] = useState<'primary' | 'fallback' | 'label'>('primary');

  const handleError = () => {
    if (stage === 'primary' && pokemon.fallbackImageUrl) {
      setStage('fallback');
      return;
    }
    setStage('label');
  };

  const activeSrc =
    stage === 'primary' ? pokemon.imageUrl : pokemon.fallbackImageUrl;

  return (
    <div
      className={`flex flex-col items-center select-none ${
        compact ? 'w-20 sm:w-24 shrink-0' : 'w-full'
      }`}
    >
      <div
        className={`${pokemon.animationClass} w-full flex items-center justify-center ${
          stage === 'fallback' ? 'bg-white border border-[#111111] p-1.5' : ''
        }`}
      >
        {stage !== 'label' && activeSrc ? (
          <img
            src={activeSrc}
            alt={pokemon.alt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={handleError}
            className="w-full h-auto max-h-56 2xl:max-h-64 object-contain pointer-events-none"
          />
        ) : (
          <span className="px-2 py-1 border border-[#111111] bg-white text-xs font-semibold text-[#111111] text-center">
            {pokemon.name}
          </span>
        )}
      </div>
      <span className="mt-1 px-2 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider border border-[#111111] bg-white text-[#111111] whitespace-nowrap">
        {pokemon.name}
      </span>
    </div>
  );
}

/**
 * Large frameless animated Pokémon distributed cleanly across the full height
 * of the outer left and right desktop margins (zero overlap with content).
 */
export function DesktopPokemonCompanions() {
  const leftTeam = COMPANION_POKEMON.filter((p) => p.side === 'left');
  const rightTeam = COMPANION_POKEMON.filter((p) => p.side === 'right');

  return (
    <>
      <aside
        aria-hidden="true"
        className="hidden xl:flex absolute inset-y-0 left-2 min-[1380px]:left-4 2xl:left-8 w-32 min-[1380px]:w-44 2xl:w-60 z-10 pointer-events-none flex-col justify-around py-28 items-center"
      >
        {leftTeam.map((pokemon) => (
          <CompanionFigure key={pokemon.id} pokemon={pokemon} />
        ))}
      </aside>

      <aside
        aria-hidden="true"
        className="hidden xl:flex absolute inset-y-0 right-2 min-[1380px]:left-auto min-[1380px]:right-4 2xl:right-8 w-32 min-[1380px]:w-44 2xl:w-60 z-10 pointer-events-none flex-col justify-around py-28 items-center"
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
      <div className="flex items-end justify-start sm:justify-center gap-3 sm:gap-5 overflow-x-auto pb-1">
        {COMPANION_POKEMON.map((pokemon) => (
          <CompanionFigure key={pokemon.id} pokemon={pokemon} compact />
        ))}
      </div>
    </div>
  );
}