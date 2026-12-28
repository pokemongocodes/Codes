import hoOhMascot from '../assets/images/ho_oh_mascot_1798495196293.jpg';
import pikachuMascot from '../assets/images/pikachu_mascot_1798495195797.jpg';
import togepiMascot from '../assets/images/togepi_mascot_1798495197092.jpg';
import mewtwoMascot from '../assets/images/mewtwo_mascot_1798495195192.jpg';
import dragoniteMascot from '../assets/images/dragonite_mascot_1798495198765.jpg';

export type CodeCategory = 'Items' | 'Research' | 'Avatar' | 'Energy';

export interface PromoCodeItem {
  id: string;
  /** The exact Pokémon GO promo code revealed after the Pokéball animation */
  code: string;
  title: string;
  rewardSummary: string;
  category: CodeCategory;
  /** Human-readable expiry or availability note */
  availability: string;
  addedDate: string;
  /** Optional featured flag shown first */
  featured?: boolean;
  notes?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CompanionPokemon {
  id: string;
  name: string;
  imageUrl: string;
  fallbackImageUrl?: string;
  side: 'left' | 'right';
  animationClass: string;
  topOffsetClass: string;
  sizeClass: string;
  alt: string;
  accentColor: string;
}

export const OFFICIAL_REDEEM_URL = 'https://store.pokemongo.com/offer-redemption';

/**
 * Edit this single array to add, update, or remove your Pokémon GO promo codes.
 * Every entry automatically gets:
 *   1. A Pokéball loading reveal animation
 *   2. One-click copy & direct Niantic Web Store redemption link
 *   3. A shareable direct reveal link (?reveal=YOUR_CODE)
 */
export const PROMO_CODES: PromoCodeItem[] = [
  {
    id: 'featured-bundle',
    code: 'POKEGOWEB2026',
    title: 'Trainer Welcome Bundle',
    rewardSummary: '10× Poké Balls · 2× Incense · 1× Star Piece',
    category: 'Items',
    availability: 'Active now',
    addedDate: 'Dec 2026',
    featured: true,
    notes: 'Single redemption per Trainer account. Check your Item Bag after redeeming.',
  },
  {
    id: 'timed-research-01',
    code: 'GOCATCHQUEST26',
    title: 'Weekend Field Timed Research',
    rewardSummary: 'Timed Research ticket · 1× Rare Candy · 3,000 Stardust',
    category: 'Research',
    availability: 'Limited window',
    addedDate: 'Dec 2026',
    notes: 'Unlocks under the Events tab immediately after redemption.',
  },
  {
    id: 'raid-supply-01',
    code: 'HYPERPOTION77',
    title: 'Gym & Raid Recovery Pack',
    rewardSummary: '5× Hyper Potions · 5× Revives · 10× Razz Berries',
    category: 'Items',
    availability: 'Active now',
    addedDate: 'Dec 2026',
  },
  {
    id: 'avatar-gear-01',
    code: 'TRAINERSTYLEGO',
    title: 'Championship Event Jacket',
    rewardSummary: 'Exclusive avatar top · Commemorative pose',
    category: 'Avatar',
    availability: 'Active now',
    addedDate: 'Dec 2026',
    notes: 'Check the Style shop inside your Trainer profile after redeeming.',
  },
  {
    id: 'fusion-energy-01',
    code: 'SOLARENERGY100',
    title: 'Legendary Raid Energy Drop',
    rewardSummary: '100× Raid Energy · 2× Golden Razz Berries',
    category: 'Energy',
    availability: 'Event drop',
    addedDate: 'Dec 2026',
    notes: 'Single redemption per Trainer account.',
  },
  {
    id: 'egg-incubator-01',
    code: 'HATCHDAY2026',
    title: 'Hatch Day Egg Boost',
    rewardSummary: '1× Incubator · 15× Great Balls · 1× Lucky Egg',
    category: 'Items',
    availability: 'Limited window',
    addedDate: 'Dec 2026',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'how-to-redeem',
    question: 'Where do I redeem Pokémon GO promo codes?',
    answer:
      'All Trainers on both Android and iOS redeem promo codes through the official Pokémon GO Web Store offer redemption page. Sign in with the same account linked to your game (Google, Apple, Trainer Club, or Niantic Kids), paste the revealed code, and click Apply.',
  },
  {
    id: 'pokeball-animation',
    question: 'Why does a Pokéball load before showing the code?',
    answer:
      'Each reveal link runs a quick, lightweight Pokéball catch animation right inside your browser to prevent accidental taps and give every code drop a classic Pokémon GO moment. It finishes in under two seconds, and you can tap Skip animation anytime if you are in a hurry.',
  },
  {
    id: 'code-not-working',
    question: 'Why does my code say invalid, expired, or already redeemed?',
    answer:
      'Double-check that there are no extra spaces before or after the code. Most promo codes are case-insensitive, limited to one use per account, and expire quickly after live events or partner campaigns end. If it still fails, the drop may have reached its global redemption limit.',
  },
  {
    id: 'where-rewards-appear',
    question: 'I redeemed a code — where do my items appear?',
    answer:
      'Rewards usually arrive in your Item Bag or Events tab within a few minutes. Close and reopen Pokémon GO if they do not show up right away, and check your Trainer Journal to confirm the items were added.',
  },
  {
    id: 'are-codes-safe',
    question: 'Is it safe to use promo codes from this page?',
    answer:
      'Yes. We never ask for your Pokémon GO password, Trainer login, or personal information. Always redeem codes exclusively on the official Pokémon GO Web Store page linked directly from the reveal card.',
  },
  {
    id: 'how-to-update',
    question: 'How often are new promo codes added?',
    answer:
      'New codes typically launch during Community Days, GO Fest, livestream championships, and brand collaborations. Bookmark this page or share direct reveal links (?reveal=CODE) with friends so everyone can grab drops quickly.',
  },
];

export const COMPANION_POKEMON: CompanionPokemon[] = [
  {
      id: 'ho-oh',
      name: 'Ho-Oh',
      imageUrl:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/250.png',
      fallbackImageUrl: hoOhMascot,
      side: 'left',
      animationClass: 'animate-mascot-soar',
      topOffsetClass: 'top-28',
      sizeClass: 'w-40 xl:w-44 2xl:w-56',
      alt: 'Ho-Oh',
      accentColor: '#dc2626',
    },
    {
      id: 'charizard',
      name: 'Charizard',
      imageUrl:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png',
      side: 'left',
      animationClass: 'animate-mascot-glide',
      topOffsetClass: 'top-[28%]',
      sizeClass: 'w-40 xl:w-44 2xl:w-56',
      alt: 'Charizard',
      accentColor: '#ea580c',
    },
  {
      id: 'pikachu',
      name: 'Pikachu',
      imageUrl:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
      fallbackImageUrl: pikachuMascot,
      side: 'left',
      animationClass: 'animate-mascot-hop',
      topOffsetClass: 'top-[48%]',
      sizeClass: 'w-36 xl:w-40 2xl:w-48',
      alt: 'Pikachu',
      accentColor: '#eab308',
    },
    {
      id: 'eevee',
      name: 'Eevee',
      imageUrl:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png',
      side: 'left',
      animationClass: 'animate-mascot-wobble',
      topOffsetClass: 'top-[68%]',
      sizeClass: 'w-32 xl:w-36 2xl:w-44',
      alt: 'Eevee',
      accentColor: '#a16207',
    },
  {
      id: 'togepi',
      name: 'Togepi',
      imageUrl:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/175.png',
      fallbackImageUrl: togepiMascot,
      side: 'left',
      animationClass: 'animate-mascot-hop',
      topOffsetClass: 'bottom-20',
      sizeClass: 'w-32 xl:w-36 2xl:w-44',
      alt: 'Togepi',
      accentColor: '#0284c7',
    },
  {
      id: 'mewtwo',
      name: 'Mewtwo',
      imageUrl:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png',
      fallbackImageUrl: mewtwoMascot,
      side: 'right',
      animationClass: 'animate-mascot-levitate',
      topOffsetClass: 'top-32',
      sizeClass: 'w-40 xl:w-44 2xl:w-56',
      alt: 'Mewtwo',
      accentColor: '#7c3aed',
    },
    {
      id: 'rayquaza',
      name: 'Rayquaza',
      imageUrl:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/384.png',
      side: 'right',
      animationClass: 'animate-mascot-soar',
      topOffsetClass: 'top-[28%]',
      sizeClass: 'w-40 xl:w-44 2xl:w-56',
      alt: 'Rayquaza',
      accentColor: '#15803d',
    },
  {
      id: 'dragonite',
      name: 'Dragonite',
      imageUrl:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/149.png',
      fallbackImageUrl: dragoniteMascot,
      side: 'right',
      animationClass: 'animate-mascot-glide',
      topOffsetClass: 'top-[50%]',
      sizeClass: 'w-40 xl:w-44 2xl:w-56',
      alt: 'Dragonite',
      accentColor: '#ea580c',
    },
    {
      id: 'lucario',
      name: 'Lucario',
      imageUrl:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png',
      side: 'right',
      animationClass: 'animate-mascot-hop',
      topOffsetClass: 'top-[70%]',
      sizeClass: 'w-36 xl:w-40 2xl:w-52',
      alt: 'Lucario',
      accentColor: '#1d4ed8',
    },
    {
      id: 'gengar',
      name: 'Gengar',
      imageUrl:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png',
      side: 'right',
      animationClass: 'animate-mascot-levitate',
      topOffsetClass: 'bottom-20',
      sizeClass: 'w-36 xl:w-40 2xl:w-52',
      alt: 'Gengar',
      accentColor: '#6b21a8',
    },
  ];
