import { hiddenPowerOf } from './hiddenPowerOf.js';
import { hiddenPower } from './attrs/powerAttrs.js';
import { withFeatures } from '../mechanics/features.js';

const ivs = v => ({ hp: v, attack: v, defense: v, speed: v, spAttack: v, spDefense: v });

describe('hiddenPowerOf', () => {
  test('gives Hidden Power\'s type and power from the IVs, by id or name', () => {
    expect(hiddenPowerOf(237, ivs(31), 3)).toEqual({ type: 'DARK', power: 70, category: 'SPECIAL' });
    expect(hiddenPowerOf('hidden_power', { ...ivs(31), attack: 30, speed: 30, spAttack: 30 }, 3).type).toBe('FIRE');
  });

  test('missing IVs are 0, and Gen 2 caps them as DVs', () => {
    expect(hiddenPowerOf(237, null, 3)).toEqual({ type: 'FIGHTING', power: 30, category: 'PHYSICAL' });
    expect(hiddenPowerOf(237, ivs(30), 2)).toEqual({ type: 'DARK', power: 70, category: 'SPECIAL' });
  });

  test('is physical or special by its type in Gen 2 and 3, and always special from Gen 4 or with the split', () => {
    const PHYSICAL = ['FIGHTING', 'FLYING', 'POISON', 'GROUND', 'ROCK', 'BUG', 'GHOST', 'STEEL'];
    const SPECIAL = ['FIRE', 'WATER', 'GRASS', 'ELECTRIC', 'PSYCHIC', 'ICE', 'DRAGON', 'DARK'];
    const keys = Object.keys(ivs(0));
    const spread = bits => Object.fromEntries(keys.map((k, i) => [k, 30 + ((bits >> i) & 1)]));
    const dvs = n => ({ ...ivs(15), attack: 12 + (n >> 2), defense: 12 + (n & 3) });
    const all = { 2: Array.from({ length: 16 }, (_, n) => dvs(n)), 3: Array.from({ length: 64 }, (_, n) => spread(n)) };
    for (const gen of [2, 3]) {
      const seen = {};
      for (const own of all[gen]) {
        const { type, category } = hiddenPowerOf(237, own, gen);
        expect(type).toBe(hiddenPower(own, gen).type);
        seen[type] = category;
        expect(hiddenPowerOf(237, own, withFeatures(gen, { physicalSpecialSplit: true })).category).toBe('SPECIAL');
      }
      expect(seen).toEqual(Object.fromEntries([...PHYSICAL.map(t => [t, 'PHYSICAL']), ...SPECIAL.map(t => [t, 'SPECIAL'])]));
    }
    for (const gen of [4, 5, 6, 7]) for (const own of all[3]) expect(hiddenPowerOf(237, own, gen).category).toBe('SPECIAL');
  });

  test('takes the type an ability gives it', () => {
    expect(hiddenPowerOf(237, ivs(31), 3, 'NORMAL')).toEqual({ type: 'NORMAL', power: 70, category: 'PHYSICAL' });
    expect(hiddenPowerOf(237, ivs(31), 4, 'NORMAL').category).toBe('SPECIAL');
  });

  test('is null for any other move, or one the generation doesn\'t have', () => {
    expect(hiddenPowerOf('tackle', ivs(31), 3)).toBeNull();
    expect(hiddenPowerOf(99999, ivs(31), 3)).toBeNull();
  });
});
