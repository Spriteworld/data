import { getTutorLearnset, canLearnFromTutor } from './index.js';
import { TUTOR_LEARNSET } from './gen3.js';
import { createDex } from '../../dex/dex.js';

describe('tutor learnsets (Gen 3, pokefirered)', () => {
  test('hold only the 15 tutor moves and the three starters\' own', () => {
    expect(new Set(Object.values(TUTOR_LEARNSET).flat()).size).toBe(18);
    expect([[3, 338], [6, 307], [9, 308]].every(([id, move]) => canLearnFromTutor(id, move))).toBe(true);
    expect(canLearnFromTutor(1, 338)).toBe(false);
  });

  test('match the decomp', () => {
    expect(getTutorLearnset(1)).toEqual([14, 34, 38, 102, 164]); // Bulbasaur
    expect(canLearnFromTutor(4, 69)).toBe(true);                 // Charmander: Seismic Toss
    expect(canLearnFromTutor(1, 69)).toBe(false);
    expect(getTutorLearnset(129)).toEqual([]);                   // Magikarp
  });

  test('each generation has its own tutors', () => {
    expect(getTutorLearnset(25, 1)).toEqual([]);
    expect(getTutorLearnset(25, 2)).toEqual([85]);               // pokecrystal: Thunderbolt
    expect(getTutorLearnset(1, 4)).toEqual([189, 210, 173, 235, 402, 282]); // pokeplatinum
    expect(canLearnFromTutor(1, 520, 5)).toBe(true);             // pokebw2: Grass Pledge
    expect(getTutorLearnset(1, 9)).toEqual([]);                  // Scarlet / Violet have none
  });

  test('a world species made from another learns what that one does', () => {
    expect(createDex().getTutorLearnset(4)).toEqual(getTutorLearnset(4));
  });
});
