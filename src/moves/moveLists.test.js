import Move from './Move.js';
import { MOVE_TABLE } from './moveTable.js';
import { GEN_OVERRIDES } from './genOverrides.js';
import { movesForGen, allMoves, moveInGen, LAST_MOVE_GEN } from './moveLists.js';
import { NORMAL } from '../types/definitions';
import { STATUS } from './definitions';

describe('moveTable', () => {
  test('ids are unique and in order', () => {
    const ids = MOVE_TABLE.map(r => r.id);
    expect(ids).toEqual([...ids].sort((a, b) => a - b));
    expect(new Set(ids).size).toBe(ids.length);
  });

  test('every override names a move that exists in its generation', () => {
    const byId = new Map(MOVE_TABLE.map(r => [r.id, r]));
    for (const [gen, entries] of Object.entries(GEN_OVERRIDES)) {
      for (const id of Object.keys(entries)) {
        expect([gen, id, moveInGen(byId.get(Number(id)) ?? {}, Number(gen))]).toEqual([gen, id, true]);
      }
    }
  });
});

describe('movesForGen', () => {
  test('list sizes: Sword / Shield drop 143 moves, Scarlet / Violet 81 more', () => {
    expect([1, 2, 3, 4, 5, 6, 7, 8, 9].map(g => movesForGen(g).length))
      .toEqual([165, 251, 354, 467, 559, 619, 722, 663, 683]);
    expect(MOVE_TABLE.filter(r => r.removedIn === 8)).toHaveLength(143);
    expect(MOVE_TABLE.filter(r => r.removedIn === 9)).toHaveLength(81);
  });

  test('returns the same cached array; out-of-range gens clamp', () => {
    expect(movesForGen(3)).toBe(movesForGen(3));
    expect(movesForGen(10)).toBe(movesForGen(LAST_MOVE_GEN));
    expect(movesForGen(0)).toBe(movesForGen(1));
  });

  test('Move instances; each gen applies its own overrides', () => {
    const chop = g => movesForGen(g).find(m => m.id === 2);
    expect(chop(1)).toBeInstanceOf(Move);
    expect(chop(1).type).toBe('NORMAL'); // Karate Chop was Normal in Gen 1
    expect(chop(2).type).toBe('FIGHTING');
    expect(chop(8)).toBeUndefined(); // dropped in Sword / Shield
  });

  test('instances do not share flag arrays with the table', () => {
    const pound = movesForGen(4).find(m => m.id === 1);
    expect(pound.flags).not.toBe(MOVE_TABLE[0].flags);
  });

  test('a move can be dropped in one generation and come back in the next', () => {
    const has = (id, g) => movesForGen(g).some(m => m.id === id);
    expect([7, 8, 9].map(g => has(464, g))).toEqual([true, false, true]); // Dark Void
    expect([7, 8, 9].map(g => has(258, g))).toEqual([true, true, false]); // Hail
    expect([8, 9].map(g => has(851, g))).toEqual([false, true]); // Tera Blast
  });

  test('belly drum (Gen 2+)', () => {
    expect(movesForGen(1).find(m => m.id === 187)).toBeUndefined();
    const move = movesForGen(2).find(m => m.id === 187);
    expect(move).toMatchObject({
      id: 187, name: 'belly drum', type: NORMAL, category: STATUS, pp: 10, gen: 2,
      target: 'USER', effect: 'BELLY_DRUM',
    });
    expect(move.flags).toEqual(['SNATCH']);
  });

  test('hand fixes: Focus Punch priority -3, Switcheroo swaps items', () => {
    expect(movesForGen(3).find(m => m.name === 'focus punch').priority).toBe(-3);
    expect(movesForGen(4).find(m => m.name === 'switcheroo').effect).toBe('TRICK');
  });
});

describe('allMoves', () => {
  test('every implemented move once, with its last generation\'s values', () => {
    const all = allMoves();
    expect(all.some(m => m.name === 'switcheroo')).toBe(true);
    expect(all.length).toBe(MOVE_TABLE.filter(r => r.implemented !== false).length);
    expect(all.find(m => m.id === 2)).toBe(movesForGen(7).find(m => m.id === 2));
    expect(all.find(m => m.id === 1)).toBe(movesForGen(9).find(m => m.id === 1));
  });
});
