import promoCodesJson from './codes.json';

export type CodeCategory = 'Items' | 'Research' | 'Avatar' | 'Energy';

export interface PromoCodeItem {
  id: string;
  /** The exact Pokémon GO promo code revealed after unlocking */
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
  /** Optional source tag preserved by the GitHub Action updater */
  source?: 'manual' | 'auto';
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

/** Paste your OGAds content locker link here */
export const CONTENT_LOCKER_URL = 'https://apptrck.org/cl/i/344ln6';

/** Change this key anytime to rotate your private owner preview bridge URL */
export const OWNER_PREVIEW_KEY = 'gocodes-owner-2026';

export const SITE_BASE_URL = 'https://pokemongocodes.github.io/Gocodes/';

/** Paste this URL into OGAds as your post-completion redirect URL */
export const UNLOCK_REDIRECT_URL = `${SITE_BASE_URL}?unlocked=1`;

/** Bookmark this private URL to inspect all unlocked codes anytime */
export const OWNER_BRIDGE_URL = `${SITE_BASE_URL}?preview=${OWNER_PREVIEW_KEY}`;

export const CLAIM_STORAGE_KEYS = {
  startedAt: 'gocode_claim_started_at_v1',
  unlocked: 'gocode_unlocked_v1',
} as const;

export const CLAIM_WINDOW_MS = 30 * 60 * 1000;

export const OFFICIAL_REDEEM_URL = 'https://store.pokemongo.com/offer-redemption';

export function buildOfficialRedeemUrl(code: string): string {
  const clean = code.trim().toUpperCase();
  return `${OFFICIAL_REDEEM_URL}?passcode=${encodeURIComponent(clean)}`;
}

const basePrefix = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

function localAsset(path: string): string {
  return `${basePrefix}${path}`;
}

export const PROMO_CODES: PromoCodeItem[] = promoCodesJson as PromoCodeItem[];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'how-to-redeem',
    question: 'Where do I redeem Pokémon GO promo codes?',
    answer:
      'All Trainers on both Android and iOS redeem promo codes through the official Pokémon GO Web Store offer redemption page. Sign in with the same account linked to your game (Google, Apple, Trainer Club, or Niantic Kids), paste the revealed code, and click Apply.',
  },
  {
    id: 'pokeball-animation',
    question: 'How do I unlock the active promo codes?',
    answer:
      'Tap Claim the Code to launch the Poké Ball animation and complete the quick verification step. Once completed, you are automatically redirected to the unlocked page showing every active promo code ready to copy and redeem.',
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
      'Yes. We never ask for your Pokémon GO password, Trainer login, or personal information. Always redeem codes exclusively on the official Pokémon GO Web Store page linked directly from each unlocked code.',
  },
  {
    id: 'how-to-update',
    question: 'How often are new promo codes added?',
    answer:
      'New codes typically launch during Community Days, GO Fest, livestream championships, and brand collaborations. Our code list checks daily for newly published drops and removes expired entries automatically.',
  },
];

export const COMPANION_POKEMON: CompanionPokemon[] = [
  {
    id: 'ho-oh',
    name: 'Ho-Oh',
    imageUrl:
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/250.png',
    fallbackImageUrl: localAsset('/src/assets/images/ho_oh_mascot_1798495196293.jpg'),
    side: 'left',
    animationClass: 'animate-mascot-soar',
    topOffsetClass: 'top-24',
    sizeClass: 'w-48 min-[1380px]:w-60 2xl:w-80',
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
    sizeClass: 'w-48 min-[1380px]:w-60 2xl:w-80',
    alt: 'Charizard',
    accentColor: '#ea580c',
  },
  {
    id: 'pikachu',
    name: 'Pikachu',
    imageUrl:
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
    fallbackImageUrl: localAsset('/src/assets/images/pikachu_mascot_1798495195797.jpg'),
    side: 'left',
    animationClass: 'animate-mascot-hop',
    topOffsetClass: 'top-[48%]',
    sizeClass: 'w-44 min-[1380px]:w-56 2xl:w-72',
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
    sizeClass: 'w-40 min-[1380px]:w-52 2xl:w-64',
    alt: 'Eevee',
    accentColor: '#a16207',
  },
  {
    id: 'togepi',
    name: 'Togepi',
    imageUrl:
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/175.png',
    fallbackImageUrl: localAsset('/src/assets/images/togepi_mascot_1798495197092.jpg'),
    side: 'left',
    animationClass: 'animate-mascot-hop',
    topOffsetClass: 'bottom-20',
    sizeClass: 'w-40 min-[1380px]:w-52 2xl:w-64',
    alt: 'Togepi',
    accentColor: '#0284c7',
  },
  {
    id: 'mewtwo',
    name: 'Mewtwo',
    imageUrl:
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png',
    fallbackImageUrl: localAsset('/src/assets/images/mewtwo_mascot_1798495195192.jpg'),
    side: 'right',
    animationClass: 'animate-mascot-levitate',
    topOffsetClass: 'top-24',
    sizeClass: 'w-48 min-[1380px]:w-60 2xl:w-80',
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
    sizeClass: 'w-48 min-[1380px]:w-60 2xl:w-80',
    alt: 'Rayquaza',
    accentColor: '#15803d',
  },
  {
    id: 'dragonite',
    name: 'Dragonite',
    imageUrl:
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/149.png',
    fallbackImageUrl: localAsset('/src/assets/images/dragonite_mascot_1798495198765.jpg'),
    side: 'right',
    animationClass: 'animate-mascot-glide',
    topOffsetClass: 'top-[50%]',
    sizeClass: 'w-48 min-[1380px]:w-60 2xl:w-80',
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
    sizeClass: 'w-44 min-[1380px]:w-56 2xl:w-72',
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
    sizeClass: 'w-44 min-[1380px]:w-56 2xl:w-72',
    alt: 'Gengar',
    accentColor: '#6b21a8',
  },
];