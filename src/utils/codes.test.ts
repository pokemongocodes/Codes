import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addUniqueId,
  buildRevealShareUrl,
  computeCodeStats,
  filterPromoCodes,
  maskPromoCode,
  normalizeCode,
  parseRevealParam,
  readStoredIdList,
  toggleIdInList,
} from './codes';
import type { PromoCodeItem } from '../data/codes';

const SAMPLE: PromoCodeItem[] = [
  {
    id: 'one',
    code: 'abc123456',
    title: 'Starter Bundle',
    rewardSummary: '10x Poke Balls',
    category: 'Items',
    availability: 'Active now',
    addedDate: 'Dec 2026',
  },
  {
    id: 'two',
    code: 'QUEST2026',
    title: 'Field Research Drop',
    rewardSummary: 'Timed Research ticket',
    category: 'Research',
    availability: 'Limited window',
    addedDate: 'Dec 2026',
  },
];

test('normalizeCode trims and uppercases promo codes', () => {
  assert.equal(normalizeCode('  go2026abc '), 'GO2026ABC');
});

test('maskPromoCode keeps only last 3 characters visible', () => {
  assert.equal(maskPromoCode('POKEGOWEB2026'), '••••••••••026');
  assert.equal(maskPromoCode('ABCD'), '••••');
});

test('filterPromoCodes filters by category and search query', () => {
  assert.equal(filterPromoCodes(SAMPLE, 'All', '').length, 2);
  assert.equal(filterPromoCodes(SAMPLE, 'Research', '').length, 1);
  assert.equal(filterPromoCodes(SAMPLE, 'Research', '')[0].id, 'two');
  assert.equal(filterPromoCodes(SAMPLE, 'All', 'starter')[0].id, 'one');
  assert.equal(filterPromoCodes(SAMPLE, 'Energy', '').length, 0);
});

test('computeCodeStats counts only valid ids and deduplicates', () => {
  const stats = computeCodeStats(SAMPLE, ['one', 'one', 'ghost'], ['two']);
  assert.deepEqual(stats, {
    total: 2,
    revealed: 1,
    redeemed: 1,
    unopened: 1,
  });
});

test('parseRevealParam resolves matching code or safe custom code', () => {
  const existing = parseRevealParam('?reveal=quest2026', SAMPLE);
  assert.equal(existing?.id, 'two');

  const custom = parseRevealParam('?reveal=LIVE99DROP', SAMPLE);
  assert.equal(custom?.code, 'LIVE99DROP');
  assert.equal(custom?.title, 'Shared Promo Code');

  const invalid = parseRevealParam('?reveal=<script>', SAMPLE);
  assert.equal(invalid, null);
});

test('buildRevealShareUrl constructs valid share URL', () => {
  assert.equal(
    buildRevealShareUrl('https://example.com', '/', 'pokegoweb2026'),
    'https://example.com/?reveal=POKEGOWEB2026'
  );
});

test('list helpers and readStoredIdList handle malformed storage gracefully', () => {
  assert.deepEqual(addUniqueId(['a'], 'a'), ['a']);
  assert.deepEqual(addUniqueId(['a'], 'b'), ['a', 'b']);
  assert.deepEqual(toggleIdInList(['a', 'b'], 'a'), ['b']);
  assert.deepEqual(toggleIdInList(['b'], 'a'), ['b', 'a']);

  assert.deepEqual(readStoredIdList({ getItem: () => '["one", 42, "two"]' }, 'k'), ['one', 'two']);
  assert.deepEqual(readStoredIdList({ getItem: () => '{bad json' }, 'k'), []);
  assert.deepEqual(readStoredIdList(null, 'k'), []);
});
