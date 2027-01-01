import { GAMES, rollWildHeldItem } from '../../index.js';
import { ITEM_CATALOG_GEN3 } from '../catalog/index.js';
import { ITEM_IDS } from '../itemIds.js';
import { WILD_ITEMS as GEN_3 } from './gen3.js';
import { WILD_ITEMS as FIRE_RED } from './fireRed.js';

const EM = { game: GAMES.POKEMON_EMERALD, generation: 3 };
const FR = { game: GAMES.POKEMON_FIRE_RED, generation: 3 };
const roll = (id, r, opts = EM) => rollWildHeldItem(id, { rng: () => r, ...opts });

test('nothing 45 times in 100, the common item 50, the rare one 5', () => {
  // Clefairy: Leppa Berry, Moon Stone
  expect([0, 0.449, 0.45, 0.949, 0.95, 0.999].map(r => roll(35, r)))
    .toEqual([null, null, 'leppa_berry', 'leppa_berry', 'moon_stone', 'moon_stone']);
});

test('only a rare item: the common share holds nothing', () => {
  expect(roll(35, 0.6, FR)).toBeNull();
  expect(roll(35, 0.96, FR)).toBe('moon_stone');
});

test('the same item twice is always held', () => {
  expect([0, 0.5, 0.99].map(r => roll(143, r))).toEqual(['leftovers', 'leftovers', 'leftovers']);
  expect(roll(143, 0, FR)).toBe('chesto_berry');
});

test('Compound Eyes in front finds more', () => {
  expect([0.19, 0.2, 0.8].map(r => roll(35, r, { ...EM, compoundEyes: true }))).toEqual([null, 'leppa_berry', 'moon_stone']);
});

test('Crystal: a quarter hold one; Red: none do', () => {
  expect([0.74, 0.75, 0.98].map(r => roll(35, r, { generation: 2 }))).toEqual([null, 'mysteryberry', 'moon_stone']);
  expect(roll(143, 0.99, { generation: 1 })).toBeNull();
});

test('a later species in a Gen 3 game holds what its own games gave it; a species with nothing, nothing', () => {
  expect(roll(415, 0.5)).toBe('honey');
  expect(roll(16, 0.99)).toBeNull();
});

test('every Gen 3 item is one the data has', () => {
  const known = new Set([...Object.keys(ITEM_CATALOG_GEN3), ...Object.values(ITEM_IDS)]);
  const ids = [GEN_3, FIRE_RED].flatMap(t => Object.values(t).flat()).filter(Boolean);
  expect([...new Set(ids)].filter(id => !known.has(id))).toEqual([]);
});
