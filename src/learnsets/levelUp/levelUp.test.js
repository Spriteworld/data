import { getLevelUpLearnset, getLevelUpMoves } from './index.js';
import { LEARNSET as GEN_1 } from './gen1.js';
import { LEARNSET as GEN_2 } from './gen2.js';
import { LEARNSET as GEN_3 } from './gen3.js';
import { LEVEL_UP } from '../tables.js';
import { createDex } from '../../dex/dex.js';
import { buildMovesFromLevelUp } from '../../pokemon/buildMon.js';
import { POKEMON_EMERALD, POKEMON_FIRE_RED, POKEMON_LEAF_GREEN, POKEMON_SWORD } from '../../games.js';
import { getMoveDef } from '../../moves/moveDefs.js';
import { isHmMove } from '../../moves/hmMoves.js';

describe('level-up learnsets (decomp-generated)', () => {
  test('cover every species of their generation', () => {
    expect(Object.keys(GEN_1)).toHaveLength(151);
    expect(Object.keys(GEN_2)).toHaveLength(251);
    expect(Object.keys(GEN_3)).toHaveLength(386);
    expect([4, 5, 6, 7].map(g => Object.keys(LEVEL_UP[g]).length)).toEqual([493, 649, 721, 809]);
  });

  test('every Gen 1 species starts with at least one level-1 move (pokered base_stats)', () => {
    expect(Object.entries(GEN_1).filter(([, list]) => list[0]?.[0] !== 1).map(([id]) => id)).toEqual([]);
  });

  test.each([1, 2, 3, 4, 5, 6, 7].map(g => [g, LEVEL_UP[g]]))('every Gen %i move resolves with getMoveDef', (gen, table) => {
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

  test('FireRed and LeafGreen have their own Gen 3 learnsets: Charmander, Dugtrio, Deoxys', () => {
    // pokefirered: Metal Claw at 13; pokeemerald: Smokescreen at 13, Rage at 19
    const frlg = [[1, 10], [1, 45], [7, 52], [13, 232], [19, 108], [25, 184], [31, 53], [37, 163], [43, 82], [49, 83]];
    for (const game of [POKEMON_FIRE_RED, POKEMON_LEAF_GREEN]) {
      expect(getLevelUpLearnset(4, 3, game)).toEqual(frlg);
      expect(createDex({ game }).getLevelUpLearnset(4)).toEqual(frlg);
      expect(getLevelUpMoves(4, 13, 3, game)).toEqual([232]);
    }
    expect(createDex({ game: POKEMON_EMERALD }).getLevelUpLearnset(4)).toEqual(GEN_3[4]);
    expect(getLevelUpMoves(4, 13, 3)).toEqual([108]);
    expect(getLevelUpLearnset(51, 3, POKEMON_FIRE_RED).slice(1, 3)).toEqual([[1, 10], [1, 28]]); // the two versions'
    expect(getLevelUpLearnset(51, 3, POKEMON_LEAF_GREEN).slice(1, 3)).toEqual([[1, 28], [1, 10]]); // #if blocks
    expect(getLevelUpMoves(386, 15, 3, POKEMON_FIRE_RED)).toEqual([269]);  // Taunt
    expect(getLevelUpMoves(386, 15, 3, POKEMON_LEAF_GREEN)).toEqual([282]); // Knock Off
    // A FireRed world on another generation's rules has that generation's
    expect(createDex({ game: POKEMON_FIRE_RED, generation: 4 }).getLevelUpLearnset(4)).toEqual(LEVEL_UP[4][4]);
    const names = game => buildMovesFromLevelUp(4, 13, 3, game).map(m => m.name);
    expect(names(POKEMON_FIRE_RED)).toContain('metal claw');
    expect(names(POKEMON_EMERALD)).not.toContain('metal claw');
  });

  test('each generation has its own: Charizard, Bulbasaur, Mewtwo', () => {
    expect(getLevelUpMoves(6, 1, 3)).not.toContain(337);                // Dragon Claw at Lv. 1: Gen 4 on
    expect(getLevelUpMoves(6, 1, 4)).toEqual([337, 421, 403, 10, 45, 52, 108]);
    expect(getLevelUpMoves(6, 32, 4)).toEqual([163]);                   // pokeplatinum: Slash
    expect(getLevelUpMoves(6, 32, 5)).toEqual([481]);                   // pokebw2: Flame Burst
    expect(getLevelUpMoves(1, 9, 5)).toEqual([22]);                     // Vine Whip
    expect(getLevelUpMoves(1, 9, 8)).toEqual([73]);                     // Leech Seed
    expect(getLevelUpMoves(150, 100, 5)).toEqual([540]);                // Psystrike
  });

  test("a species the generation's game doesn't have is read from the nearest that does", () => {
    expect(LEVEL_UP[9][13]).toBeUndefined(); // Weedle isn't in Scarlet / Violet
    expect(getLevelUpLearnset(13, 9)).toEqual(LEVEL_UP[8][13]);
    // Snivy in a Gen 3 world: Black 2 / White 2's list, without the moves Gen 3 doesn't have
    const snivy = getLevelUpLearnset(495, 3);
    expect(snivy).toEqual(LEVEL_UP[5][495].filter(([, m]) => getMoveDef(m, 3)));
    expect(snivy.length).toBeGreaterThan(3);
    expect(snivy.length).toBeLessThan(LEVEL_UP[5][495].length);
    expect(createDex({ generation: 3 }).getLevelUpLearnset(1)).toEqual(GEN_3[1]);
  });

  test.each([8, 9])('a Gen %i learnset has only moves the generation has', (gen) => {
    for (const id of Object.keys(LEVEL_UP[gen])) for (const [, m] of getLevelUpLearnset(Number(id), gen)) expect(getMoveDef(m, gen)).not.toBeNull();
  });

  test('Gen 9 learnsets have the Gen 9 moves, and those Sword / Shield dropped that came back', () => {
    expect(getLevelUpLearnset(7, 9)).toContainEqual([36, 834]); // Squirtle: Wave Crash
    expect(getLevelUpLearnset(491, 9).map(([, m]) => m)).toContain(464); // Darkrai: Dark Void
    expect(getLevelUpLearnset(7, 8).every(([, m]) => m < 827)).toBe(true);
  });

  test('a move learned on evolving (level 0, Gen 7+) is not one a wild Pokémon has', () => {
    expect(getLevelUpMoves(12, 0, 7)).toEqual([16]); // Butterfree: Gust
    expect(getLevelUpLearnset(6, 9)[0]).toEqual([0, 403]); // Charizard: Air Slash, at no other level
    const names = level => buildMovesFromLevelUp(6, level, 9, POKEMON_SWORD).map(m => m.name.toLowerCase());
    expect(names(1)).toHaveLength(4);
    expect(names(1)).not.toContain('air slash');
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
