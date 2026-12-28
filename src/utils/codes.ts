import type { CodeCategory, PromoCodeItem } from '../data/codes';

export type FilterOption = 'All' | CodeCategory;

export const FILTER_OPTIONS: FilterOption[] = ['All', 'Items', 'Research', 'Avatar', 'Energy'];

export const STORAGE_KEYS = {
  revealedIds: 'gocode_revealed_ids_v1',
  redeemedIds: 'gocode_redeemed_ids_v1',
} as const;

export function normalizeCode(raw: string): string {
  return raw.trim().toUpperCase();
}

export function maskPromoCode(code: string): string {
  const clean = normalizeCode(code);
  if (clean.length <= 4) {
    return '•'.repeat(clean.length);
  }
  const suffix = clean.slice(-3);
  return `${'•'.repeat(Math.max(4, clean.length - 3))}${suffix}`;
}

export function filterPromoCodes(
  items: PromoCodeItem[],
  category: FilterOption,
  query: string
): PromoCodeItem[] {
  const trimmed = query.trim().toLowerCase();

  return items.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!trimmed) {
      return true;
    }
    return (
      item.title.toLowerCase().includes(trimmed) ||
      item.rewardSummary.toLowerCase().includes(trimmed) ||
      item.category.toLowerCase().includes(trimmed) ||
      item.availability.toLowerCase().includes(trimmed)
    );
  });
}

export function computeCodeStats(
  items: PromoCodeItem[],
  revealedIds: string[],
  redeemedIds: string[]
): {
  total: number;
  revealed: number;
  redeemed: number;
  unopened: number;
} {
  const validIds = new Set(items.map((i) => i.id));
  const revealedSet = new Set(revealedIds.filter((id) => validIds.has(id)));
  const redeemedSet = new Set(redeemedIds.filter((id) => validIds.has(id)));

  return {
    total: items.length,
    revealed: revealedSet.size,
    redeemed: redeemedSet.size,
    unopened: Math.max(0, items.length - revealedSet.size),
  };
}

export function parseRevealParam(
  search: string,
  items: PromoCodeItem[]
): PromoCodeItem | null {
  const params = new URLSearchParams(search);
  const target = params.get('reveal');
  if (!target) {
    return null;
  }

  const normalized = normalizeCode(target);
  const match = items.find(
    (item) => normalizeCode(item.code) === normalized || item.id.toUpperCase() === normalized
  );
  if (match) {
    return match;
  }

  // Allow sharing any custom code directly via ?reveal=CUSTOMCODE
  if (/^[A-Z0-9-]{4,32}$/.test(normalized)) {
    return {
      id: `custom-${normalized.toLowerCase()}`,
      code: normalized,
      title: 'Shared Promo Code',
      rewardSummary: 'Redeem on the official Pokémon GO Web Store to claim rewards',
      category: 'Items',
      availability: 'Shared link',
      addedDate: 'Direct link',
      notes: 'This code was opened from a direct Pokéball reveal link.',
    };
  }

  return null;
}

export function buildRevealShareUrl(origin: string, pathname: string, code: string): string {
  const url = new URL(pathname || '/', origin);
  url.searchParams.set('reveal', normalizeCode(code));
  return url.toString();
}

export function readStoredIdList(storage: Pick<Storage, 'getItem'> | null, key: string): string[] {
  if (!storage) {
    return [];
  }
  try {
    const raw = storage.getItem(key);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter((item): item is string => typeof item === 'string');
  } catch {
    return [];
  }
}

export function toggleIdInList(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((entry) => entry !== id) : [...list, id];
}

export function addUniqueId(list: string[], id: string): string[] {
  return list.includes(id) ? list : [...list, id];
}
