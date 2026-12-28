import { useState } from 'react';
import { COMPANION_POKEMON, type CompanionPokemon } from '../data/codes';

function CompanionFigure({
  pokemon,
  compact = false,
}: {
  pokemon: CompanionPokemon;
  compact?: boolean;
}) {
  const [stage, setStage] = useState<'primary' | 'fallback' | 'hidden'>('primary');

  const handleError = () => {
    if (stage === 'primary' && pokemon.fallbackImageUrl) {
      setStage('fallback');
      return;
    }
    setStage('hidden');
  };

  if (stage === 'hidden') {
    return null;
  }

  const activeSrc =
    stage === 'primary' ? pokemon.imageUrl : pokemon.fallbackImageUrl;

  return (
    <div
      className={`flex items-center justify-center select-none ${
        compact ? 'w-24 sm:w-28 shrink-0' : 'w-full'
      }`}
    >
      <div
        className={`${pokemon.animationClass} w-full flex items-center justify-center ${
          stage === 'fallback' ? 'bg-white rounded-full p-2 border-2 border-[#111111]' : ''
        }`}
      >
        {activeSrc && (
          <img
            src={activeSrc}
            alt={pokemon.alt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={handleError}
            className="w-full h-auto max-h-80 min-[1380px]:max-h-96 2xl:max-h-[28rem] object-contain pointer-events-none"
          />
        )}
      </div>
    </div>
  );
}

/**
 * Large nameless animated Pokémon placed down the outer left and right
 * desktop margins across the full height of the page.
 */
export function DesktopPokemonCompanions() {
  const leftTeam = COMPANION_POKEMON.filter((p) => p.side === 'left');
  const rightTeam = COMPANION_POKEMON.filter((p) => p.side === 'right');

  return (
    <>
      <aside
        aria-hidden="true"
        className="hidden xl:flex absolute inset-y-0 left-0 min-[1380px]:left-2 2xl:left-4 w-44 min-[1380px]:w-56 2xl:w-72 z-10 pointer-events-none flex-col justify-around py-20 items-center"
      >
        {leftTeam.map((pokemon) => (
          <CompanionFigure key={pokemon.id} pokemon={pokemon} />
        ))}
      </aside>

      <aside
        aria-hidden="true"
        className="hidden xl:flex absolute inset-y-0 right-0 min-[1380px]:right-2 2xl:right-4 w-44 min-[1380px]:w-56 2xl:w-72 z-10 pointer-events-none flex-col justify-around py-20 items-center"
      >
        {rightTeam.map((pokemon) => (
          <CompanionFigure key={pokemon.id} pokemon={pokemon} />
        ))}
      </aside>
    </>
  );
}

/**
 * Larger nameless companion row for mobile and tablet screens where side
 * margins are unavailable.
 */
export function MobileCompanionStrip() {
  return (
    <div
      className="xl:hidden mt-8 pt-6 border-t-2 border-[#111111]/15"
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