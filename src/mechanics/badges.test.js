import { withFeatures, defaultFeatures } from './features.js';
import {
  BADGE_BOOST_TABLES, badgeBoostCounts, applyBadgeBoost, glacierBadgeBoostsSpDefense, spDefenseBadgeCount, restackBadgeBoosts,
} from './badges.js';
import { getEffectiveSpeed } from './turnOrder.js';

const ALL = { attack: 1, defense: 1, speed: 1, spAttack: 1, spDefense: 1 };

describe('badgeBoosts battle feature', () => {
  test('defaults to the generation\'s table, off from Gen 4', () => {
    expect([1, 2, 3, 4, 8].map(g => defaultFeatures(g).badgeBoosts)).toEqual(['gen1', 'gen2', 'gen3', 'none', 'none']);
  });
});

describe('badgeBoostCounts', () => {
  test('gen1: Boulder Attack, Thunder Defense, Soul Speed, Volcano Special (pokered)', () => {
    expect(badgeBoostCounts([1, 2, 3, 4, 5, 6, 7, 8], 1)).toEqual(ALL);
    expect(badgeBoostCounts([5], 1)).toEqual({ speed: 1 });
  });
  test('gen2: Zephyr Attack, Plain Speed, Mineral Defense, Glacier Sp. Atk + Sp. Def (pokecrystal)', () => {
    expect(badgeBoostCounts([3], 2)).toEqual({ speed: 1 });
    expect(badgeBoostCounts([6], 2)).toEqual({ defense: 1 });
    expect(badgeBoostCounts([7], 2)).toEqual({ spAttack: 1, spDefense: 1 });
  });
  test('gen3: badges 1, 3, 5, 7 (pokeemerald)', () => {
    expect(badgeBoostCounts([1, 3, 5, 7], 3)).toEqual(ALL);
    expect(badgeBoostCounts([2, 4, 6, 8], 3)).toBeNull();
  });
  test('none with no badges, off feature or Gen 4+', () => {
    expect(badgeBoostCounts([], 3)).toBeNull();
    expect(badgeBoostCounts(undefined, 3)).toBeNull();
    expect(badgeBoostCounts([1], 4)).toBeNull();
    expect(badgeBoostCounts([1], withFeatures(3, { badgeBoosts: 'none' }))).toBeNull();
    expect(badgeBoostCounts([5], withFeatures(4, { badgeBoosts: 'gen3' }))).toEqual({ defense: 1 });
  });
  test('the tables are frozen', () => {
    expect(Object.isFrozen(BADGE_BOOST_TABLES.gen1)).toBe(true);
  });
});

describe('applyBadgeBoost', () => {
  test('gen1 / gen2: stat + stat/8 per boost, capped at 999', () => {
    expect(applyBadgeBoost(100, 1, 1)).toBe(112);
    expect(applyBadgeBoost(100, 2, 1)).toBe(126);
    expect(applyBadgeBoost(950, 1, 2)).toBe(999);
    expect(applyBadgeBoost(100, 0, 1)).toBe(100);
  });
  test('gen3: ×110/100 once', () => {
    expect(applyBadgeBoost(100, 1, 3)).toBe(110);
    expect(applyBadgeBoost(99, 3, 3)).toBe(108);
  });
  test('none: unchanged', () => {
    expect(applyBadgeBoost(100, 1, 4)).toBe(100);
  });
});

describe('glacierBadgeBoostsSpDefense (pokecrystal bug)', () => {
  test.each([[205, false], [206, true], [432, true], [433, false], [660, false], [661, true], [900, true]])(
    'staged Sp. Atk %i → %s', (spAtk, boosts) => expect(glacierBadgeBoostsSpDefense(spAtk)).toBe(boosts),
  );
  test('spDefenseBadgeCount applies it only on the gen2 table with faithfulBugsGen2', () => {
    const boost = { spAttack: 1, spDefense: 1 };
    expect(spDefenseBadgeCount(boost, 100, 2)).toBe(0);
    expect(spDefenseBadgeCount(boost, 250, 2)).toBe(1);
    expect(spDefenseBadgeCount(boost, 100, withFeatures(2, { faithfulBugsGen2: false }))).toBe(1);
    expect(spDefenseBadgeCount(boost, 100, 3)).toBe(1);
    expect(spDefenseBadgeCount(null, 300, 2)).toBe(0);
  });
});

describe('restackBadgeBoosts (Gen 1 stacking bug)', () => {
  test('the changed stat goes back to one, every other badge stat gains one', () => {
    const once = restackBadgeBoosts(ALL, ALL, 'attack');
    expect(once).toEqual({ attack: 1, defense: 2, speed: 2, spAttack: 2, spDefense: 2 });
    expect(restackBadgeBoosts(once, ALL, 'speed')).toEqual({ attack: 2, defense: 3, speed: 1, spAttack: 3, spDefense: 3 });
  });
  test('Special moves Sp. Atk and Sp. Def together', () => {
    expect(restackBadgeBoosts(ALL, ALL, 'spDefense')).toEqual({ attack: 2, defense: 2, speed: 2, spAttack: 1, spDefense: 1 });
  });
  test('only owned badge stats', () => {
    expect(restackBadgeBoosts({ speed: 1 }, { speed: 1 }, 'attack')).toEqual({ speed: 2 });
    expect(restackBadgeBoosts(null, null, 'attack')).toBeNull();
  });
});

describe('getEffectiveSpeed with badges', () => {
  test('Gen 1/2: ×9/8 on the staged Speed, before paralysis', () => {
    expect(getEffectiveSpeed({ speed: 100, badgeBoost: { speed: 1 } }, 1)).toBe(112);
    expect(getEffectiveSpeed({ speed: 100, status: 'PARALYZE', badgeBoost: { speed: 1 } }, 2)).toBe(28);
    expect(getEffectiveSpeed({ speed: 100, speedStage: 2, badgeBoost: { speed: 2 } }, 1)).toBe(253); // 200 → 225 → 253
  });
  test('Gen 3: ×110/100 after the stage, before Macho Brace', () => {
    expect(getEffectiveSpeed({ speed: 100, speedStage: 1, badgeBoost: { speed: 1 } }, 3)).toBe(165);
    expect(getEffectiveSpeed({ speed: 100, holdEffect: 'MACHO_BRACE', badgeBoost: { speed: 1 } }, 3)).toBe(55);
  });
  test('no boost with the feature off', () => {
    expect(getEffectiveSpeed({ speed: 100, badgeBoost: { speed: 1 } }, withFeatures(3, { badgeBoosts: 'none' }))).toBe(100);
  });
});
