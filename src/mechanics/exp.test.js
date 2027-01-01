import { splitExp, gainEvs, gainStatExp, levelUpFriendship, walkingFriendship, poisonFaintFriendship, expForLevel, levelForExp, capExp } from './exp.js';
import { GROWTH } from '../pokemon/experience/growth.js';

const baseStats = { hp: 50, attack: 60, defense: 70, spAttack: 90, spDefense: 30, speed: 80, special: 95 };
const r = (o = {}) => ({ level: 20, ...o });

describe('splitExp (Gen 3, pokeemerald Cmd_getexp)', () => {
  test('living participants split baseExp·level/7; the fainted and level 100 get nothing', () => {
    const grants = splitExp({ baseExp: 100, level: 21, baseStats, evYield: { attack: 2 },
      receivers: [r({ participant: true }), r({ participant: true, fainted: true }), r({ participant: true }), r({ participant: true, level: 100 })] }, 3);
    // calc 300 / 3 living participants (the level 100 one still counts) = 100
    expect(grants.map(g => [g.index, g.exp])).toEqual([[0, 100], [2, 100]]);
    expect(grants[0].evs).toEqual({ hp: 0, attack: 2, defense: 0, spAttack: 0, spDefense: 0, speed: 0 });
  });

  test('an Exp. Share holder takes half; boosts are Lucky Egg, trainer, traded, each ×1.5 rounded down', () => {
    const grants = splitExp({ baseExp: 100, level: 21, baseStats, trainer: true,
      receivers: [r({ participant: true, luckyEgg: true }), r({ participant: true, traded: true }), r({ expShare: true })] }, 3);
    // half 150: participants 75 each, holder 150
    expect(grants).toMatchObject([
      { index: 0, exp: 168, boosted: false }, // 75 → 112 → 168
      { index: 1, exp: 168, boosted: true },  // 75 → 112 → 168
      { index: 2, exp: 225 },                 // 150 → 225
    ]);
  });

  test('a holder that took part gets both shares in one grant; shares are at least 1', () => {
    const grants = splitExp({ baseExp: 1, level: 2, baseStats,
      receivers: [r({ participant: true, expShare: true }), r({ participant: true })] }, 3);
    expect(grants.map(g => g.exp)).toEqual([2, 1]);
  });
});

describe('splitExp (Gen 2, pokecrystal GiveExperiencePoints)', () => {
  test('with an Exp. Share the data is halved; participants then holders, each pass divided by its count', () => {
    const grants = splitExp({ baseExp: 100, level: 21, baseStats, trainer: true,
      receivers: [r({ participant: true, luckyEgg: true }), r({ participant: true }), r({ expShare: true }), r({ expShare: true, fainted: true })] }, 2);
    expect(grants).toEqual([
      // halved baseExp 50 / 2 = 25 → 75; trainer 112; Lucky Egg 168
      { index: 0, exp: 168, boosted: false, statExp: { hp: 12, attack: 15, defense: 17, speed: 20, special: 22 } },
      { index: 1, exp: 112, boosted: false, statExp: { hp: 12, attack: 15, defense: 17, speed: 20, special: 22 } },
      // second pass: halved data, one living holder → 150; trainer 225
      { index: 2, exp: 225, boosted: false, statExp: { hp: 25, attack: 30, defense: 35, speed: 40, special: 45 } },
    ]);
  });

  test('no minimum: tiny yields can give 0', () => {
    const grants = splitExp({ baseExp: 3, level: 2, baseStats, receivers: [r({ participant: true })] }, 2);
    expect(grants[0].exp).toBe(0);
  });
});

describe('splitExp (Gen 1, pokered GainExperience)', () => {
  test('divided by living participants; traded then trainer boost; Special from the Special base', () => {
    const grants = splitExp({ baseExp: 100, level: 21, baseStats, trainer: true,
      receivers: [r({ participant: true, traded: true }), r({ participant: true }), r({ participant: true, fainted: true }), r({ participant: true }), r({ expShare: true })] }, 1);
    // 100 / 3 = 33 → 99; traded 148; trainer 222
    expect(grants.map(g => [g.index, g.exp, g.boosted])).toEqual([[0, 222, true], [1, 148, false], [3, 148, false]]);
    expect(grants[0].statExp).toEqual({ hp: 16, attack: 20, defense: 23, speed: 26, special: 31 });
  });
});

describe('splitExp with the useModernExpSplit battle feature (B_SPLIT_EXP)', () => {
  const { withFeatures } = require('./features.js');
  const party = [r({ participant: true }), r({ participant: true }), r(), r({ expShare: true }), r({ fainted: true })];
  const split = (generation, extra = {}) => splitExp({ baseExp: 100, level: 21, baseStats, receivers: party, ...extra }, generation)
    .map(g => [g.index, g.exp]);

  test('Gen 6+ default: every participant gets the full calc, a holder calc/2', () => {
    expect(split(withFeatures(6, { expShare: 'hold-item' }))).toEqual([[0, 300], [1, 300], [3, 150]]);
    expect(split(withFeatures(3, { useModernExpSplit: true }))).toEqual([[0, 300], [1, 300], [3, 150]]);
    expect(split(6)).toEqual([[0, 300], [1, 300], [2, 150], [3, 150]]); // with the party-wide share
    expect(split(withFeatures(6, { useModernExpSplit: false }))).toEqual([[0, 150], [1, 150], [2, 150], [3, 150]]);
  });

  test('Gen 1–2: participants get the full data, a Gen 2 holder the halved data', () => {
    const grants = splitExp({ baseExp: 100, level: 21, baseStats, receivers: party }, withFeatures(2, { useModernExpSplit: true }));
    expect(grants.map(g => [g.index, g.exp])).toEqual([[0, 300], [1, 300], [3, 150]]);
    expect(grants[0].statExp).toEqual({ hp: 50, attack: 60, defense: 70, speed: 80, special: 90 });
    expect(grants[2].statExp).toEqual({ hp: 25, attack: 30, defense: 35, speed: 40, special: 45 });
    expect(split(withFeatures(1, { useModernExpSplit: true }))).toEqual([[0, 300], [1, 300]]);
  });
});

describe('splitExp with the useModernScaledExp battle feature (B_SCALED_EXP)', () => {
  const { withFeatures } = require('./features.js');
  const scaled = withFeatures(3, { useModernScaledExp: true });

  test('baseExp·level/5, then scaled by the level gap after the boosts, + 1', () => {
    const grants = splitExp({ baseExp: 100, level: 21, baseStats, trainer: true,
      receivers: [r({ participant: true }), r({ participant: true, level: 50 })] }, withFeatures(3, { useModernScaledExp: true, useModernExpSplit: true }));
    // calc 420; trainer ×1.5 = 630; ×⌊52^2.5⌋/⌊51^2.5⌋ + 1 = 662 at level 20; level 50 gets less
    expect(grants[0].exp).toBe(662);
    expect(grants[1].exp).toBeLessThan(grants[0].exp);
    expect(splitExp({ baseExp: 100, level: 21, baseStats, receivers: [r({ participant: true })] }, scaled)[0].exp).toBe(441);
  });

  test('stat exp is not scaled (Gen 1–2)', () => {
    const grants = splitExp({ baseExp: 100, level: 21, baseStats, receivers: [r({ participant: true })] }, withFeatures(2, { useModernScaledExp: true }));
    expect(grants[0]).toMatchObject({ exp: 441, statExp: { hp: 50, attack: 60, defense: 70, speed: 80, special: 90 } });
  });
});

describe('gainEvs', () => {
  test('Pokérus and Macho Brace double; capped at 255 per stat and 510 total in HP, Atk, Def, Spe order', () => {
    expect(gainEvs({ attack: 254 }, { attack: 2, speed: 1 }, { pokerus: true, machoBrace: true })).toMatchObject({ attack: 255, speed: 4 });
    expect(gainEvs({ hp: 255, attack: 254 }, { defense: 3, speed: 3 })).toMatchObject({ defense: 1, speed: 0 });
  });
});

describe('gainStatExp', () => {
  test('adds the gains, doubled by Pokérus in Gen 2 only, capped at 65535', () => {
    expect(gainStatExp({ hp: 65530 }, { hp: 10, special: 5 }, { pokerus: true }, 2)).toMatchObject({ hp: 65535, special: 10 });
    expect(gainStatExp({}, { special: 5 }, { pokerus: true }, 1)).toMatchObject({ special: 5 });
  });
});

describe('levelUpFriendship', () => {
  test('+5 / +3 / +2; Soothe Bell ×1.5 and Luxury Ball +1 in Gen 3; nothing in Gen 1', () => {
    expect([99, 100, 200, 254].map(f => levelUpFriendship(f, {}, 3))).toEqual([104, 103, 202, 255]);
    expect(levelUpFriendship(70, { holdEffect: 'FRIENDSHIP_UP', ball: 'Luxury Ball' }, 3)).toBe(78);
    expect(levelUpFriendship(70, { holdEffect: 'FRIENDSHIP_UP' }, 2)).toBe(75);
    expect(levelUpFriendship(70, {}, 1)).toBe(70);
    expect(levelUpFriendship(70, { atMetLocation: true }, 3)).toBe(76);
    expect(levelUpFriendship(70, { atMetLocation: true }, 2)).toBe(75);
  });
});

describe('friendship on the field', () => {
  test('walking: +1, +1 in a Luxury Ball, +1 where it was met (Gen 3); capped; nothing in Gen 1', () => {
    expect([0, 150, 254, 255].map(f => walkingFriendship(f, {}, 3))).toEqual([1, 151, 255, 255]);
    expect(walkingFriendship(70, { ball: 'luxury_ball', atMetLocation: true }, 3)).toBe(73);
    expect(walkingFriendship(70, { ball: 'luxury_ball', atMetLocation: true }, 2)).toBe(71);
    expect(walkingFriendship(70, {}, 1)).toBe(70);
  });

  test('a faint from poison: -5, -10 from 200; not below 0; nothing in Gen 1', () => {
    expect([3, 99, 199, 200].map(f => poisonFaintFriendship(f, 3))).toEqual([0, 94, 194, 190]);
    expect(poisonFaintFriendship(70, 1)).toBe(70);
  });
});

describe('expForLevel / levelForExp / capExp', () => {
  test('use the growth-rate tables, level 1 = 0', () => {
    expect(expForLevel(GROWTH.MEDIUM_FAST, 1)).toBe(0);
    expect(expForLevel(GROWTH.MEDIUM_FAST, 10)).toBe(1000);
    expect(levelForExp(GROWTH.MEDIUM_FAST, 999)).toBe(9);
    expect(levelForExp(GROWTH.MEDIUM_FAST, 1000)).toBe(10);
    expect(levelForExp(GROWTH.MEDIUM_FAST, 5_000_000)).toBe(100);
    expect(capExp(GROWTH.MEDIUM_FAST, 5_000_000)).toBe(1_000_000);
  });
});

describe('splitExp with the expMultiplier battle feature', () => {
  const { withFeatures } = require('./features.js');
  const grant = (mult, baseExp = 100, gen = 3) => splitExp({ baseExp, level: 21, baseStats, evYield: { attack: 2 },
    receivers: [r({ participant: true })] }, withFeatures(gen, { expMultiplier: mult }));

  test('multiplies each grant after the other boosts, floored; EVs unchanged', () => {
    expect(grant(1)[0].exp).toBe(300);
    expect(grant(2)[0].exp).toBe(600);
    expect(grant(1.5, 101)[0].exp).toBe(454); // ⌊303 × 1.5⌋ = ⌊454.5⌋
    expect(grant(2)[0].evs).toEqual(grant(1)[0].evs);
    expect(grant(2, 100, 2)[0].exp).toBe(600);
  });

  test('a non-zero grant keeps at least 1; 0 gives none', () => {
    expect(grant(0.01, 3)[0].exp).toBe(1); // ⌊9 × 0.01⌋ = 0 → 1
    expect(grant(0)[0].exp).toBe(0);
  });
});

describe('splitExp with the expShare battle feature', () => {
  const { withFeatures } = require('./features.js');
  const party = [r({ participant: true }), r({ participant: true }), r(), r({ expShare: true }), r({ fainted: true })];
  // The old split and flat EXP, so only the Exp. Share changes (Gen 6+ default to the full split, Gen 7+ to scaled EXP).
  const OLD = { useModernExpSplit: false, useModernScaledExp: false };
  const gen = (n, features = {}) => withFeatures(n, { ...OLD, ...features });
  const split = (generation, extra = {}) => splitExp({ baseExp: 100, level: 21, baseStats, receivers: party, ...extra }, generation)
    .map(g => [g.index, g.exp]);
  const PARTY = [[0, 150], [1, 150], [2, 150], [3, 150]];

  test('hold-item (Gen 2–5 default): the holder splits it', () => {
    expect(split(3)).toEqual([[0, 75], [1, 75], [3, 150]]);
    expect(split(gen(7, { expShare: 'hold-item' }))).toEqual([[0, 75], [1, 75], [3, 150]]);
  });

  test('always-on (Gen 8+ default): participants keep the full split, every other living member gets calc/2', () => {
    expect(split(withFeatures(3, { expShare: 'always-on' }))).toEqual(PARTY);
    expect(split(gen(8))).toEqual(PARTY);
    expect(split(gen(8), { expShareOn: false })).toEqual(PARTY);
  });

  test('key-item (Gen 6–7 default) and toggle: party-wide while on, participants only while off, the held item ignored', () => {
    for (const generation of [gen(6), withFeatures(3, { expShare: 'key-item' }), withFeatures(3, { expShare: 'toggle' })]) {
      expect(split(generation)).toEqual(PARTY);
      expect(split(generation, { expShareOn: false })).toEqual([[0, 150], [1, 150]]);
    }
  });

  test('Gen 1–2 party-wide: participants get the unhalved data; others get the halved data, not divided', () => {
    const grants = splitExp({ baseExp: 100, level: 21, baseStats, receivers: party }, withFeatures(2, { expShare: 'always-on' }));
    expect(grants.map(g => [g.index, g.exp])).toEqual(PARTY);
    expect(grants[2].statExp).toEqual({ hp: 25, attack: 30, defense: 35, speed: 40, special: 45 });
    expect(split(withFeatures(2, { expShare: 'toggle' }), { expShareOn: false })).toEqual([[0, 150], [1, 150]]);
    expect(split(withFeatures(1, { expShare: 'always-on' }))).toEqual(PARTY);
  });
});
