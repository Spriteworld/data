import { FORMAT_LAYOUT, formatLayout, isAdjacentIndex, adjacentTo } from './battleEnums.js';

describe('FORMAT_LAYOUT', () => {
  test('slots per side', () => {
    const slots = Object.fromEntries(Object.entries(FORMAT_LAYOUT).map(([k, l]) => [k, [l.player, l.enemy]]));
    expect(slots).toEqual({ single: [1, 1], double: [2, 2], triple: [3, 3], horde: [1, 5], boss: [2, 1], raid: [4, 1], sextuple: [6, 6] });
  });
  test('a layout is only the field: which formats and types are allowed is the ruleset\'s (mechanics/ruleset.js)', () => {
    expect(Object.values(FORMAT_LAYOUT).every(l => Object.keys(l).sort().join() === 'adjacency,enemy,player')).toBe(true);
  });
  test('formatLayout returns null for unknown ids', () => {
    expect(formatLayout('triple')).toBe(FORMAT_LAYOUT.triple);
    expect(formatLayout('rotation')).toBeNull();
    expect(formatLayout('toString')).toBeNull();
  });
});

describe('isAdjacentIndex', () => {
  test('all: everyone but the battler itself', () => {
    expect(isAdjacentIndex(0, 3)).toBe(true);
    expect(isAdjacentIndex(0, 2)).toBe(true);
    expect(isAdjacentIndex(2, 2)).toBe(false);
  });

  // Triple: player 0 / 2 / 4 (left, centre, right), enemy 1 / 3 / 5 facing them mirrored.
  test.each([
    [0, [2, 3, 5]],
    [2, [0, 4, 1, 3, 5]],
    [4, [2, 1, 3]],
    [1, [3, 2, 4]],
    [3, [1, 5, 0, 2, 4]],
    [5, [3, 0, 2]],
  ])('line: battler %i reaches %j', (i, near) => {
    for (const j of [0, 1, 2, 3, 4, 5]) expect([i, j, isAdjacentIndex(i, j, 'line', 3)]).toEqual([i, j, near.includes(j)]);
  });

  test('adjacentTo filters by the context, or keeps everyone without isAdjacent', () => {
    const ctx = { isAdjacent: (a, b) => isAdjacentIndex(a.index, b.index, 'line', 3) };
    const at = i => ({ index: i });
    expect(adjacentTo(ctx, at(0), [at(1), at(3), at(5)]).map(b => b.index)).toEqual([3, 5]);
    expect(adjacentTo({}, at(0), [at(1), at(3)]).map(b => b.index)).toEqual([1, 3]);
  });
});
