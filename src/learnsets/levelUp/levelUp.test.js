import { getLevelUpLearnset, getLevelUpMoves } from './index.js';
import { LEARNSET as GEN_1 } from './gen1.js';
import { LEARNSET as GEN_2 } from './gen2.js';
import { LEARNSET as GEN_3 } from './gen3.js';
import { getMoveDef } from '../../moves/moveDefs.js';
import { isHmMove } from '../../moves/hmMoves.js';

describe('level-up learnsets (decomp-generated)', () => {
  test('cover every species of their generation', () => {
    expect(Object.keys(GEN_1)).toHaveLength(151);
    expect(Object.keys(GEN_2)).toHaveLength(251);
    expect(Object.keys(GEN_3)).toHaveLength(386);
  });

  test('every Gen 1 species starts with at least one level-1 move (pokered base_stats)', () => {
    expect(Object.entries(GEN_1).filter(([, list]) => list[0]?.[0] !== 1).map(([id]) => id)).toEqual([]);
  });

  test.each([[1, GEN_1], [2, GEN_2], [3, GEN_3]])('every Gen %i move resolves with getMoveDef', (gen, table) => {
    const missing = [];
    for (const [id, list] of Object.entries(table)) {
      for (const [, move] of list) if (!getMoveDef(move, gen)) missing.push(`${id}:${move}`);
    }
    expect(missing).toEqual([]);
  });

  test("match the decomps: pokered Farfetch'd, pokeemerald Mr. Mime's shared level", () => {
    // Peck, Sand Attack: pokered base_stats' starting moves, as level-1 entries
    expect(getLevelUpLearnset(83, 1)).toEqual([[1, 64], [1, 28], [7, 43], [15, 31], [23, 14], [31, 97], [39, 163]]);
    expect(getLevelUpMoves(122, 21, 3)).toEqual([113, 115]); // Light Screen, Reflect
    expect(getLevelUpMoves(1, 7, 3)).toEqual([73]); // Leech Seed
    expect(getLevelUpMoves(9999, 7, 3)).toEqual([]);
  });
});

describe('isHmMove', () => {
  test('per-generation HM lists', () => {
    expect(isHmMove(57, 1)).toBe(true);
    expect(isHmMove(127, 1)).toBe(false); // Waterfall: HM in Gen 2+
    expect(isHmMove(250, 2)).toBe(true);  // Whirlpool: Gen 2 only
    expect(isHmMove(250, 3)).toBe(false);
    expect(isHmMove(291, 3)).toBe(true);  // Dive
  });
});
