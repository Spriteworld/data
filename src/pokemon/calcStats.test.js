import { STATS } from '../stats';
import { calcStats, gen12Dvs } from './calcStats.js';
import { storedStats } from './storedStats.js';

const ivs = (o = {}) => ({
  [STATS.HP]: 0, [STATS.ATTACK]: 0, [STATS.DEFENSE]: 0,
  [STATS.SPECIAL_ATTACK]: 0, [STATS.SPECIAL_DEFENSE]: 0, [STATS.SPEED]: 0, ...o,
});
const base = { hp: 45, attack: 49, defense: 49, spAttack: 65, spDefense: 65, speed: 45 };

describe('gen12Dvs', () => {
  test('builds the HP DV from the low bits of Attack, Defense, Speed and Special', () => {
    const d = gen12Dvs(ivs({ [STATS.ATTACK]: 1, [STATS.DEFENSE]: 0, [STATS.SPEED]: 1, [STATS.SPECIAL_ATTACK]: 1, [STATS.HP]: 0 }));
    expect(d[STATS.HP]).toBe(0b1011);
  });
  test('Special Defense uses the Special DV and values clamp to 15', () => {
    const d = gen12Dvs(ivs({ [STATS.SPECIAL_ATTACK]: 31, [STATS.SPECIAL_DEFENSE]: 2 }));
    expect(d[STATS.SPECIAL_ATTACK]).toBe(15);
    expect(d[STATS.SPECIAL_DEFENSE]).toBe(15);
  });
  test('deriving twice gives the same DVs', () => {
    const once = gen12Dvs(ivs({ [STATS.ATTACK]: 7, [STATS.SPEED]: 4, [STATS.SPECIAL_ATTACK]: 9 }));
    expect(gen12Dvs(once)).toEqual(once);
  });
});

describe('calcStats', () => {
  test('Gen 1/2 ignore a stored HP / Special Defense DV', () => {
    const raw = ivs({ [STATS.HP]: 15, [STATS.SPECIAL_DEFENSE]: 15 });
    for (const gen of [1, 2]) {
      expect(calcStats({ baseStats: base, level: 50, ivs: raw, evs: ivs() }, gen))
        .toEqual(calcStats({ baseStats: base, level: 50, ivs: ivs(), evs: ivs() }, gen));
    }
  });
  test('Gen 3 uses every IV as given', () => {
    const s = calcStats({ baseStats: base, level: 50, ivs: ivs({ [STATS.HP]: 31 }), evs: ivs() }, 3);
    expect(s.hp).toBe(calcStats({ baseStats: base, level: 50, ivs: ivs(), evs: ivs() }, 3).hp + 15);
  });
  test('Shedinja always has 1 HP', () => {
    expect(calcStats({ species: 'shedinja', baseStats: base, level: 50, ivs: ivs({ [STATS.HP]: 31 }), evs: ivs() }, 3).hp).toBe(1);
  });
});

describe('storedStats', () => {
  test('Gen 2: the HP DV comes from the other DVs, as in battle', () => {
    const mon = { species: 'bulbasaur', level: 50, ivs: { hp: 15, attack: 0, defense: 0, spAttack: 0, spDefense: 15, speed: 0 } };
    const zero = { ...mon, ivs: { hp: 0, attack: 0, defense: 0, spAttack: 0, spDefense: 0, speed: 0 } };
    expect(storedStats(mon, 2)).toEqual(storedStats(zero, 2));
  });
});
