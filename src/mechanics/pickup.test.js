import { withFeatures, defaultFeatures } from './features.js';
import FakeRng from './testing/FakeRng.js';
import { pickupItem, rollPickup, PICKUP_EMERALD, PICKUP_FRLG } from './pickup.js';
import { ITEM_IDS } from '../items/itemIds.js';

describe('pickupItem: emerald (pokeemerald Cmd_pickup)', () => {
  test.each([
    [0, 5, 'potion'], [29, 5, 'potion'], [30, 5, 'antidote'], [97, 5, 'ultra_ball'],
    [99, 5, 'hyper_potion'], [98, 5, 'nugget'],
    [0, 11, 'antidote'], [0, 100, 'hyper_potion'], [97, 100, 'max_elixir'],
    [99, 100, 'leftovers'], [98, 100, 'tm26_earthquake'], [50, 1, 'great_ball'],
  ])('rand %i at level %i → %s', (rand, level, item) => {
    expect(pickupItem(rand, level, 'emerald')).toBe(item);
  });
});

describe('pickupItem: frlg (pokefirered Cmd_pickup)', () => {
  test.each([[0, 'oran_berry'], [14, 'oran_berry'], [15, 'cheri_berry'], [79, 'tm10_hidden_power'], [98, 'durin_berry'], [99, 'belue_berry']])(
    'rand %i → %s', (rand, item) => expect(pickupItem(rand, 50, 'frlg')).toBe(item),
  );
});

describe('rollPickup', () => {
  test('finds nothing 9 times in 10 (one roll)', () => {
    const rng = new FakeRng([1]);
    expect(rollPickup({ level: 5 }, rng, 3)).toBeNull();
    expect(rng.calls).toEqual([['int', 10, 1]]);
  });
  test('then rolls the table', () => {
    expect(rollPickup({ level: 5 }, new FakeRng([0, 30]), 3)).toBe('antidote');
    expect(rollPickup({ level: 5 }, new FakeRng([0, 99]), withFeatures(3, { pickupTable: 'frlg' }))).toBe('belue_berry');
  });
  test('the pickupTable feature defaults to emerald', () => {
    expect(defaultFeatures(3).pickupTable).toBe('emerald');
  });
  test('ids are snake_case; the bag items among them match ITEM_IDS', () => {
    const ids = [...PICKUP_EMERALD.items, ...PICKUP_EMERALD.rare, ...PICKUP_FRLG.map(([id]) => id)];
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(_[a-z0-9]+)*$/);
    const known = new Set(Object.values(ITEM_IDS));
    for (const id of ['potion', 'antidote', 'super_potion', 'great_ball', 'ultra_ball', 'rare_candy', 'hp_up', 'max_elixir']) expect(known.has(id)).toBe(true);
  });
});
