import { getEggMoves } from './index.js';
import { getMoveDef } from '../../moves/moveDefs.js';

describe('egg moves', () => {
  test('each generation has its own', () => {
    expect(getEggMoves(1, 1)).toEqual([]);                        // no breeding
    expect(getEggMoves(1, 2)).toEqual([113, 130, 219, 13, 80]);   // pokecrystal
    expect(getEggMoves(1, 3)).toEqual(getEggMoves(1));
    expect(getEggMoves(1, 4)).toContain(437);                     // pokeplatinum: Leaf Storm
    expect(getEggMoves(1, 5)).toContain(202);                     // pokebw2: Giga Drain
    expect(getEggMoves(1, 8)).toEqual([174, 275, 267, 80, 130, 92]);
  });

  test.each([2, 3, 4, 5, 6, 7, 8, 9])('Gen %i lists only species an egg can be, with moves the generation has', (gen) => {
    for (const evolved of [2, 3, 5, 25, 26, 130]) expect(getEggMoves(evolved, gen)).toEqual([]);
    expect(getEggMoves(172, gen).length).toBeGreaterThan(0); // Pichu
    for (let id = 1; id <= 1025; id++) for (const m of getEggMoves(id, gen)) expect(getMoveDef(m, gen)).not.toBeNull();
  });
});
