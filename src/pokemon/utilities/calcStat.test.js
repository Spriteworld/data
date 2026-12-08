import { STATS } from '../../index';
import { NATURES } from '../index';
import { GEN_1, GEN_2, GEN_3, GEN_6 } from '../../pokedex/generations';
import { calcStat, getNatureWeighting } from './calcStat';

const statsOf = (mon, generation) => Object.fromEntries(Object.values(STATS).map(stat => [stat,
  calcStat(stat, mon.level, mon.nature, mon.pokemon.base_stats, mon.ivs, mon.evs, generation)]));

let pokemon = {
  species: 12,
  level: 53,
  nature: 'modest',
  pokemon: {
    base_stats: {
      [STATS.HP]: 60,
      [STATS.ATTACK]: 45,
      [STATS.DEFENSE]: 50,
      [STATS.SPECIAL_ATTACK]: 80,
      [STATS.SPECIAL_DEFENSE]: 80,
      [STATS.SPEED]: 70,
    },
  },
  ivs: {
    [STATS.HP]: 28,
    [STATS.ATTACK]: 4,
    [STATS.DEFENSE]: 17,
    [STATS.SPECIAL_ATTACK]: 30,
    [STATS.SPECIAL_DEFENSE]: 27,
    [STATS.SPEED]: 31,
  },
  evs: {
    [STATS.HP]: 4,
    [STATS.ATTACK]: 0,
    [STATS.DEFENSE]: 0,
    [STATS.SPECIAL_ATTACK]: 254,
    [STATS.SPECIAL_DEFENSE]: 0,
    [STATS.SPEED]: 252,
  },
};
let expected = {
  [STATS.HP]: 141,
  [STATS.ATTACK]: 48,
  [STATS.DEFENSE]: 67,
  [STATS.SPECIAL_ATTACK]: 152,
  [STATS.SPECIAL_DEFENSE]: 104,
  [STATS.SPEED]: 129,
};

describe('calcStat: a whole stat block', () => {
  test('all', () => {
    expect(statsOf(pokemon)).toStrictEqual(expected);
  });
});

describe('calcStat should generate correct stats given known info', () => {
  Object.keys(expected).forEach(stat => {
    test(stat, () => {
      expect(calcStat(
        stat,
        pokemon.level,
        pokemon.nature,
        pokemon.pokemon.base_stats,
        pokemon.ivs,
        pokemon.evs
      ))
        .toBe(expected[stat]);
    });
  });
});

describe('getNatureWeighting should return correct weightings based on stat given', () => {
  test('should return 1', () => {
    expect(getNatureWeighting(STATS.ATTACK, 'hardy')).toBe(1);
  });

  test('should return 1.1', () => {
    expect(getNatureWeighting(STATS.ATTACK, 'lonely')).toBe(1.1);
  });

  test('should return 0.9', () => {
    expect(getNatureWeighting(STATS.ATTACK, 'bold')).toBe(0.9);
  });
});

// Pikachu base stats (Gen 1 has one Special; SpA/SpD both carry it here).
const pikachuBase = {
  [STATS.HP]: 35,
  [STATS.ATTACK]: 55,
  [STATS.DEFENSE]: 30,
  [STATS.SPECIAL_ATTACK]: 50,
  [STATS.SPECIAL_DEFENSE]: 50,
  [STATS.SPEED]: 90,
};
const allStats = v => Object.fromEntries(Object.values(STATS).map(s => [s, v]));

describe('calcStat', () => {
  test('Gen 3+ formula: floor(floor((2B + IV + EV/4) · L/100 + 5) · nature)', () => {
    // Timid L50, 31 IV, 252 EV: Speed (2·90 + 31 + 63) · 50/100 = 137 → 142 · 1.1 = 156
    expect(calcStat(STATS.SPEED, 50, 'timid', pikachuBase, allStats(31), allStats(252), 3)).toBe(156);
    // Attack is lowered: (110 + 31 + 63) · 0.5 = 102 → 107 · 0.9 = 96
    expect(calcStat(STATS.ATTACK, 50, 'timid', pikachuBase, allStats(31), allStats(252), 3)).toBe(96);
    // HP: floor(204 · 0.5) + 50 + 10 → (70 + 31 + 63) = 164 · 0.5 = 82 + 60 = 142
    expect(calcStat(STATS.HP, 50, 'timid', pikachuBase, allStats(31), allStats(252), 3)).toBe(142);
  });

  test('Gen 1–2 formula: floor(((B + DV) · 2 + ceil(√statExp)/4) · L/100) + 5', () => {
    // Attack L50 DV 15, no stat exp: (55 + 15) · 2 · 0.5 + 5 = 75
    expect(calcStat(STATS.ATTACK, 50, null, pikachuBase, allStats(15), allStats(0), 1)).toBe(75);
    // HP: (35 + 15) · 2 · 0.5 + 50 + 10 = 110
    expect(calcStat(STATS.HP, 50, null, pikachuBase, allStats(15), allStats(0), 1)).toBe(110);
    // stat exp 65025 → √ = 255 → 63: floor((140 + 63) · 0.5) + 5 = 101 + 5 = 106
    expect(calcStat(STATS.ATTACK, 50, null, pikachuBase, allStats(15), allStats(65025), 2)).toBe(106);
  });

  test('Gen 1 and Gen 3 give different results for the same inputs', () => {
    const args = [STATS.ATTACK, 50, 'hardy', pikachuBase, allStats(15), allStats(0)];
    // Gen 1: 75 (above). Gen 3: floor((110 + 15) · 0.5) + 5 = 62 + 5 = 67
    expect(calcStat(...args, 1)).toBe(75);
    expect(calcStat(...args, 3)).toBe(67);
  });

  test('accepts numeric and GEN_N object generations alike', () => {
    const args = [STATS.SPEED, 50, 'timid', pikachuBase, allStats(31), allStats(252)];
    expect(calcStat(...args, GEN_3)).toBe(calcStat(...args, 3));
    expect(calcStat(...args, GEN_1)).toBe(calcStat(...args, 1));
    expect(calcStat(...args, GEN_2)).toBe(calcStat(...args, 2));
    expect(calcStat(...args, GEN_6)).toBe(calcStat(...args, 6));
  });

  test('defaults to the Gen 3 formula with no generation', () => {
    const args = [STATS.SPEED, 50, 'timid', pikachuBase, allStats(31), allStats(252)];
    expect(calcStat(...args)).toBe(156);
  });

  test('Gen 1–2 clamps DVs to 15 and ignores nature', () => {
    expect(calcStat(STATS.ATTACK, 50, 'adamant', pikachuBase, allStats(31), allStats(0), 1)).toBe(75);
  });

  test('Gen 1–2 stat exp bonus at the 65535 maximum', () => {
    // pokered CalcStat (home/move_mon.asm) caps the stat-exp square root at 255, so the
    // max bonus is 255/4 = 63 and L100 Attack is (55 + 15)·2 + 63 + 5 = 208.
    expect(calcStat(STATS.ATTACK, 100, null, pikachuBase, allStats(15), allStats(65535), 1)).toBe(208);
  });

  test('accepts a lowercase stat key', () => {
    expect(calcStat('speed', 50, 'timid', pikachuBase, allStats(31), allStats(252), 3)).toBe(156);
  });

  test('accepts a nature object', () => {
    expect(calcStat(STATS.SPEED, 50, NATURES.TIMID, pikachuBase, allStats(31), allStats(252), 3)).toBe(156);
  });

  test('treats a missing nature as Hardy', () => {
    expect(calcStat(STATS.SPEED, 50, null, pikachuBase, allStats(31), allStats(252), 3)).toBe(142);
  });

  test('clamps the level to 100 and treats a non-numeric level as 1', () => {
    const at = lvl => calcStat(STATS.HP, lvl, 'hardy', pikachuBase, allStats(31), allStats(0), 3);
    expect(at(150)).toBe(at(100));
    // L1 HP: floor(101 · 1/100) + 1 + 10 = 12
    expect(at('abc')).toBe(12);
    expect(at(0)).toBe(12);
    expect(at('50')).toBe(at(50));
  });

  test('throws for an invalid stat', () => {
    expect(() => calcStat('luck', 50, 'hardy', pikachuBase, allStats(31), allStats(0), 3)).toThrow('stat is invalid!');
  });

  test('throws when baseStats, ivs or evs are incomplete', () => {
    const debug = jest.spyOn(console, 'debug').mockImplementation(() => {});
    try {
      const partial = { [STATS.HP]: 1 };
      expect(() => calcStat(STATS.HP, 50, 'hardy', partial, allStats(31), allStats(0), 3))
        .toThrow('baseStats doesnt have all necessary keys');
      expect(() => calcStat(STATS.HP, 50, 'hardy', pikachuBase, partial, allStats(0), 3))
        .toThrow('ivs doesnt have all necessary keys');
      expect(() => calcStat(STATS.HP, 50, 'hardy', pikachuBase, allStats(31), undefined, 1))
        .toThrow('evs doesnt have all necessary keys');
    } finally {
      debug.mockRestore();
    }
  });

  test('throws for an invalid nature (Gen 3+ only)', () => {
    expect(() => calcStat(STATS.SPEED, 50, 'grumpy', pikachuBase, allStats(31), allStats(0), 3))
      .toThrow('Nature "GRUMPY" is invalid!');
    expect(calcStat(STATS.SPEED, 50, 'grumpy', pikachuBase, allStats(15), allStats(0), 1)).toBe(110);
  });
});

describe('calcStat: generation formulas', () => {
  test('uses the Gen 1 formula for generation 1', () => {
    const mon = { level: 50, nature: 'hardy', pokemon: { base_stats: pikachuBase }, ivs: allStats(15), evs: allStats(0) };
    const stats = statsOf(mon, GEN_1);
    expect(stats[STATS.HP]).toBe(110);
    expect(stats[STATS.ATTACK]).toBe(75);
    // (90 + 15) · 2 · 0.5 + 5 = 110
    expect(stats[STATS.SPEED]).toBe(110);
    expect(statsOf(mon, 3)[STATS.SPEED]).toBe(102);
  });
});

describe('getNatureWeighting', () => {
  test('accepts a nature object and any case', () => {
    expect(getNatureWeighting(STATS.SPEED, NATURES.TIMID)).toBe(1.1);
    expect(getNatureWeighting('attack', 'Timid')).toBe(0.9);
  });

  test('returns 1 for a stat the nature does not touch', () => {
    expect(getNatureWeighting(STATS.DEFENSE, 'timid')).toBe(1);
  });

  test('throws for an unknown nature', () => {
    expect(() => getNatureWeighting(STATS.ATTACK, 'grumpy')).toThrow('Nature "GRUMPY" is invalid!');
  });
});
