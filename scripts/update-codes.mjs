import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const CODES_PATH = path.join(ROOT_DIR, 'src', 'data', 'codes.json');

const DEFAULT_SOURCE_URL = 'https://leekduck.com/promo-codes/';
const FEED_URL = (process.env.CODES_FEED_URL || '').trim();
const VALID_CODE_RE = /^[A-Z0-9-]{4,32}$/;
const VALID_CATEGORIES = new Set(['Items', 'Research', 'Avatar', 'Energy']);
const FETCH_TIMEOUT_MS = 15000;

function formatCurrentMonth(date = new Date()) {
  return date.toLocaleString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&times;/gi, '×')
    .replace(/&#x27;|&apos;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

function inferCategory(text) {
  const lower = text.toLowerCase();
  if (lower.includes('research') || lower.includes('quest') || lower.includes('ticket')) {
    return 'Research';
  }
  if (lower.includes('energy')) {
    return 'Energy';
  }
  if (
    lower.includes('avatar') ||
    lower.includes('shirt') ||
    lower.includes('hat') ||
    lower.includes('jacket') ||
    lower.includes('bag') ||
    lower.includes('pose') ||
    lower.includes('shoes') ||
    lower.includes('outfit')
  ) {
    return 'Avatar';
  }
  return 'Items';
}

function slugId(code) {
  return `auto-${code.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
}

async function fetchWithTimeout(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Gocodes-Updater/1.0 (+https://pokemongocodes.github.io/Gocodes/)',
        Accept: 'application/json,text/html;q=0.9,*/*;q=0.8',
      },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} from ${url}`);
    }
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

function parseJsonFeed(rawText, addedDate) {
  const parsed = JSON.parse(rawText);
  if (!Array.isArray(parsed)) {
    throw new Error('JSON feed must be an array of promo code objects.');
  }
  const results = [];
  const seen = new Set();

  for (const entry of parsed) {
    const code = String(entry?.code || '').trim().toUpperCase();
    if (!VALID_CODE_RE.test(code) || seen.has(code)) {
      continue;
    }
    seen.add(code);
    const rewardSummary = String(entry?.rewardSummary || 'In-game event reward bundle').trim();
    const title = String(entry?.title || `Event Drop ${code}`).trim();
    const categoryCandidate = String(entry?.category || '').trim();
    const category = VALID_CATEGORIES.has(categoryCandidate)
      ? categoryCandidate
      : inferCategory(`${title} ${rewardSummary}`);

    results.push({
      id: String(entry?.id || slugId(code)).trim(),
      code,
      title,
      rewardSummary,
      category,
      availability: String(entry?.availability || 'Active now').trim(),
      addedDate: String(entry?.addedDate || addedDate).trim(),
      ...(entry?.notes ? { notes: String(entry.notes).trim() } : {}),
      source: 'auto',
    });
  }

  return results;
}

function parseLeekDuckHtml(html, addedDate) {
  const results = [];
  const seen = new Set();

  // Extract passcode links targeting the official Pokémon GO Web Store
  const linkRe = /<a[^>]+href=["'][^"']*offer-redemption\?passcode=([A-Za-z0-9-]+)[^"']*["'][^>]*>([\s\S]*?)<\/a>/gi;
  let match;

  while ((match = linkRe.exec(html)) !== null) {
    const code = match[1].trim().toUpperCase();
    if (!VALID_CODE_RE.test(code) || seen.has(code)) {
      continue;
    }
    seen.add(code);

    const contextStart = Math.max(0, match.index - 450);
    const contextEnd = Math.min(html.length, match.index + match[0].length + 250);
    const contextText = stripTags(html.slice(contextStart, contextEnd));
    const anchorText = stripTags(match[2]);

    const rewardSummary =
      anchorText && anchorText.toUpperCase() !== code && anchorText.length <= 120
        ? anchorText
        : 'Verified event reward bundle';

    const title = `Promo Drop · ${code}`;
    const category = inferCategory(`${contextText} ${rewardSummary}`);

    results.push({
      id: slugId(code),
      code,
      title,
      rewardSummary,
      category,
      availability: 'Active now',
      addedDate,
      source: 'auto',
    });
  }

  return results;
}

async function readExistingCodes() {
  try {
    const raw = await fs.readFile(CODES_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return { raw, list: Array.isArray(parsed) ? parsed : [] };
  } catch {
    return { raw: '[]', list: [] };
  }
}

async function main() {
  const { raw: existingRaw, list: existingList } = await readExistingCodes();
  const addedDate = formatCurrentMonth();
  const targetUrl = FEED_URL || DEFAULT_SOURCE_URL;

  let fetchedItems = [];
  try {
    const body = await fetchWithTimeout(targetUrl);
    fetchedItems = FEED_URL
      ? parseJsonFeed(body, addedDate)
      : parseLeekDuckHtml(body, addedDate);
  } catch (error) {
    console.warn(`Skipping update: failed to fetch ${targetUrl} (${error.message})`);
    return;
  }

  // Guardrail: never wipe existing codes if upstream layout changes or returns empty
  if (fetchedItems.length === 0) {
    console.warn(`Skipping update: 0 valid promo codes found from ${targetUrl}`);
    return;
  }

  const existingByCode = new Map();
  const manualEntries = [];

  for (const item of existingList) {
    const normalized = String(item?.code || '').trim().toUpperCase();
    if (!normalized) {
      continue;
    }
    existingByCode.set(normalized, item);
    if (item.source === 'manual') {
      manualEntries.push(item);
    }
  }

  const merged = [];
  const includedCodes = new Set();

  for (const manual of manualEntries) {
    const code = manual.code.trim().toUpperCase();
    if (!includedCodes.has(code)) {
      includedCodes.add(code);
      merged.push(manual);
    }
  }

  for (const fresh of fetchedItems) {
    if (includedCodes.has(fresh.code)) {
      continue;
    }
    includedCodes.add(fresh.code);
    const prev = existingByCode.get(fresh.code);
    // Preserve existing richer titles/rewards/dates if code was already tracked
    merged.push(prev ? { ...fresh, ...prev, code: fresh.code, source: prev.source || 'auto' } : fresh);
  }

  if (!merged.some((item) => item.featured) && merged.length > 0) {
    merged[0] = { ...merged[0], featured: true };
  }

  const nextRaw = `${JSON.stringify(merged, null, 2)}\n`;
  if (nextRaw.trim() === existingRaw.trim()) {
    console.log('No promo code changes detected.');
    return;
  }

  await fs.writeFile(CODES_PATH, nextRaw, 'utf8');
  console.log(`Updated ${CODES_PATH} with ${merged.length} active promo codes.`);
}

main();