import * as gen_1 from './gen_1';
import * as gen_2 from './gen_2';
import * as gen_6 from './gen_6';
import * as gen_3 from './gen_3';
import { calcTypeEffectiveness } from './index';

describe('New Types get added across generations', () => {
  let expected_gen_1 = {
    'NORMAL': 'NORMAL',
    'FIRE': 'FIRE',
    'WATER': 'WATER',
    'ELECTRIC': 'ELECTRIC',
    'GRASS': 'GRASS',
    'ICE': 'ICE',
    'FIGHTING': 'FIGHTING',
    'POISON': 'POISON',
    'GROUND': 'GROUND',
    'FLYING': 'FLYING',
    'PSYCHIC': 'PSYCHIC',
    'BUG': 'BUG',
    'ROCK': 'ROCK',
    'GHOST': 'GHOST',
    'DRAGON': 'DRAGON'
  };
  test('types are correct for gen 1', () => {
    expect(gen_1.TYPES).toStrictEqual(expected_gen_1);
  });

  let expected_gen_2 = {
    'NORMAL': 'NORMAL',
    'FIRE': 'FIRE',
    'WATER': 'WATER',
    'ELECTRIC': 'ELECTRIC',
    'GRASS': 'GRASS',
    'ICE': 'ICE',
    'FIGHTING': 'FIGHTING',
    'POISON': 'POISON',
    'GROUND': 'GROUND',
    'FLYING': 'FLYING',
    'PSYCHIC': 'PSYCHIC',
    'BUG': 'BUG',
    'ROCK': 'ROCK',
    'GHOST': 'GHOST',
    'DRAGON': 'DRAGON',
    'DARK': 'DARK',
    'STEEL': 'STEEL'
  };
  test('types are correct for gen 2', () => {
    expect(gen_2.TYPES).toStrictEqual(expected_gen_2);
  });

  let expected_gen_6 = {
    'NORMAL': 'NORMAL',
    'FIRE': 'FIRE',
    'WATER': 'WATER',
    'ELECTRIC': 'ELECTRIC',
    'GRASS': 'GRASS',
    'ICE': 'ICE',
    'FIGHTING': 'FIGHTING',
    'POISON': 'POISON',
    'GROUND': 'GROUND',
    'FLYING': 'FLYING',
    'PSYCHIC': 'PSYCHIC',
    'BUG': 'BUG',
    'ROCK': 'ROCK',
    'GHOST': 'GHOST',
    'DRAGON': 'DRAGON',
    'DARK': 'DARK',
    'STEEL': 'STEEL',
    'FAIRY': 'FAIRY'
  };
  test('types are correct for gen 6', () => {
    expect(gen_6.TYPES).toStrictEqual(expected_gen_6);
  });
});

describe('ordered decomp matchup tables (MATCHUPS)', () => {
  const kindOf = m => ({ 0: 'IMMUNITY', 5: 'RESIST', 20: 'STRENGTH' }[m]);
  test.each([['gen_1', gen_1, 82], ['gen_2', gen_2, 110]])('%s: legacy maps are derived from MATCHUPS', (_, chart, rows) => {
    expect(chart.MATCHUPS).toHaveLength(rows);
    for (const [a, d, m] of chart.MATCHUPS) expect(chart[kindOf(m)][a]).toContain(d);
    const pairs = Object.entries({ IMMUNITY: 0, RESIST: 5, STRENGTH: 20 })
      .flatMap(([k, m]) => Object.entries(chart[k]).flatMap(([a, ds]) => ds.map(d => `${a}|${d}|${m}`)));
    expect(new Set(pairs)).toEqual(new Set(chart.MATCHUPS.map(r => r.join('|'))));
  });
  test('Foresight cut-off: Gen 1 none, Gen 2 before Normal/Fighting → Ghost', () => {
    expect(gen_1.FORESIGHT_INDEX).toBe(gen_1.MATCHUPS.length);
    expect(gen_2.MATCHUPS.slice(gen_2.FORESIGHT_INDEX)).toEqual([['NORMAL', 'GHOST', 0], ['FIGHTING', 'GHOST', 0]]);
  });
  test('Gen 3 table is identical to Gen 2', () => {
    expect(gen_3.MATCHUPS).toBe(gen_2.MATCHUPS);
    expect(gen_3.FORESIGHT_INDEX).toBe(gen_2.FORESIGHT_INDEX);
  });
});

describe('calcTypeEffectiveness — validation', () => {
  test('throws when no chart is given', () => {
    expect(() => calcTypeEffectiveness('FIRE', ['GRASS'])).toThrow('Types are invalid!');
  });

  test('throws when the chart is missing a table', () => {
    const { IMMUNITY, ...partial } = gen_2;
    expect(IMMUNITY).toBeDefined();
    expect(() => calcTypeEffectiveness('FIRE', ['GRASS'], partial)).toThrow('Types dont have enough values!');
  });

  test('throws for an attacking type not in the chart', () => {
    expect(() => calcTypeEffectiveness('DARK', ['NORMAL'], gen_1)).toThrow('attkType is invalid!');
    expect(() => calcTypeEffectiveness('FAIRY', ['NORMAL'], gen_2)).toThrow('attkType is invalid!');
  });

  test('throws for an invalid first or second defending type', () => {
    expect(() => calcTypeEffectiveness('FIRE', ['STEEL'], gen_1)).toThrow('defTypes 1 is invalid!');
    expect(() => calcTypeEffectiveness('FIRE', ['GRASS', 'STEEL'], gen_1)).toThrow('defTypes 2 is invalid!');
  });
});

describe('calcTypeEffectiveness — multipliers', () => {
  test('returns 4 for a double weakness', () => {
    expect(calcTypeEffectiveness('ICE', ['GRASS', 'FLYING'], gen_2)).toBe(4);
    expect(calcTypeEffectiveness('ICE', ['DRAGON', 'FLYING'], gen_6)).toBe(4);
  });

  test('returns 0.25 for a double resistance', () => {
    expect(calcTypeEffectiveness('FIRE', ['WATER', 'ROCK'], gen_2)).toBe(0.25);
  });

  test('returns 0 when either type is immune', () => {
    expect(calcTypeEffectiveness('ELECTRIC', ['WATER', 'GROUND'], gen_2)).toBe(0);
  });

  test('returns 1 for a weakness cancelled by a resistance', () => {
    expect(calcTypeEffectiveness('FIRE', ['GRASS', 'WATER'], gen_2)).toBe(1);
  });

  test('differs by generation where the chart changed', () => {
    // pokered: Bug is super effective on Poison and Poison on Bug; Gen 2 made both resisted.
    expect(calcTypeEffectiveness('BUG', ['POISON'], gen_1)).toBe(2);
    expect(calcTypeEffectiveness('BUG', ['POISON'], gen_2)).toBe(0.5);
    // Ghost vs Psychic: 0 in Gen 1 (pokered bug), 2 from Gen 2.
    expect(calcTypeEffectiveness('GHOST', ['PSYCHIC'], gen_1)).toBe(0);
    expect(calcTypeEffectiveness('GHOST', ['PSYCHIC'], gen_2)).toBe(2);
    // Steel resists Ghost/Dark until Gen 6.
    expect(calcTypeEffectiveness('DARK', ['STEEL'], gen_2)).toBe(0.5);
    expect(calcTypeEffectiveness('DARK', ['STEEL'], gen_6)).toBe(1);
  });

  test('keeps multiplying with a third super-effective type', () => {
    expect(calcTypeEffectiveness('ICE', ['GRASS', 'FLYING', 'GROUND'], gen_2)).toBe(8);
  });
});
