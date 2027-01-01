import path from 'path';
import { loadDecompMoves } from './testing/decompMoves.js';
import { loadLaterDecompMoves } from './testing/laterDecompMoves.js';

/**
 * Checks the hand-maintained move fields of every Gen 1–3 move (type, power, accuracy, PP,
 * category) against the decomp move tables (testing/decompMoves.js lists the files, and how our
 * data represents what the decomps store differently). scripts/gen-moves.mjs writes the other
 * fields (effect, target, priority, flags) from the same files, so together they cover each
 * generation's move data. Skipped when decomps/ is not checked out.
 */
const decomp = loadDecompMoves(path.resolve(__dirname, '../../decomps'));

(decomp ? describe : describe.skip)('move data matches the decomps', () => {
  test.each([[1, 165], [2, 251], [3, 354]])('Gen %i: the decomp lists %i moves', (gen, count) => {
    expect(decomp.rows[gen]).toHaveLength(count);
  });

  test.each([1, 2, 3])('Gen %i: type, power, accuracy, PP and category match', gen => {
    const bad = decomp.rows[gen]
      .map(row => ({ row, diff: decomp.mismatches(gen, row) }))
      .filter(({ diff }) => diff.length)
      .map(({ row, diff }) => `${row.id} ${row.name}: ${diff.join(', ')}`);
    expect(bad).toEqual([]);
  });
});

describe.each([[4, 467], [5, 559]])('Gen %i move data matches the decomp', (gen, count) => {
  const later = loadLaterDecompMoves(path.resolve(__dirname, '../../decomps'), gen);
  const check = later ? test : test.skip;

  check('it lists every move', () => {
    expect(later.rows).toHaveLength(count);
  });

  check('type, category, power, accuracy, PP, priority, effect chance, target and flags match', () => {
    const bad = later.rows
      .map(row => ({ row, diff: later.mismatches(row) }))
      .filter(({ diff }) => diff.length)
      .map(({ row, diff }) => `${row.name}: ${diff.join(', ')}`);
    expect(bad).toEqual([]);
  });

  check('moves that share an effect in the decomp share one of ours', () => {
    expect(later.effectGroups()).toEqual({});
  });
});
