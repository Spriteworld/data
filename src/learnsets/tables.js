import { POKEMON_FIRE_RED, POKEMON_LEAF_GREEN } from '../games.js';
import { genNumber } from '../mechanics/util.js';
import { getMoveDef } from '../moves/moveDefs.js';
import { LEARNSET as LEVEL_1 } from './levelUp/gen1.js';
import { LEARNSET as LEVEL_2 } from './levelUp/gen2.js';
import { LEARNSET as LEVEL_3 } from './levelUp/gen3.js';
import { LEARNSET as FIRE_RED } from './levelUp/gen3FireRed.js';
import { LEARNSET as LEAF_GREEN } from './levelUp/gen3LeafGreen.js';
import { LEARNSET as LEVEL_4 } from './levelUp/gen4.js';
import { LEARNSET as LEVEL_5 } from './levelUp/gen5.js';
import { LEARNSET as LEVEL_6 } from './levelUp/gen6.js';
import { LEARNSET as LEVEL_7 } from './levelUp/gen7.js';
import { LEARNSET as LEVEL_8 } from './levelUp/gen8.js';
import { LEARNSET as LEVEL_9 } from './levelUp/gen9.js';

/** Level-up tables by generation. Which species a generation's game has is what its table lists. */
export const LEVEL_UP = {
  1: LEVEL_1, 2: LEVEL_2, 3: LEVEL_3, 4: LEVEL_4, 5: LEVEL_5, 6: LEVEL_6, 7: LEVEL_7, 8: LEVEL_8, 9: LEVEL_9,
};

/** Level-up tables of the games whose learnsets aren't those of their generation's table (Gen 3's is Emerald's). */
const LEVEL_UP_BY_GAME = {
  [POKEMON_FIRE_RED]: { ...LEVEL_UP, 3: { ...LEVEL_3, ...FIRE_RED } },
  [POKEMON_LEAF_GREEN]: { ...LEVEL_UP, 3: { ...LEVEL_3, ...LEAF_GREEN } },
};

/**
 * The level-up tables, by generation, a game's world reads.
 * @param {string} [game] - A GAMES value
 */
export const levelUpTables = game => LEVEL_UP_BY_GAME[game] ?? LEVEL_UP;

const LAST_GEN = 9;

/**
 * The generation whose tables a species is read from: the one asked for when its game has the species, else the
 * latest before it that does (Gen 7 for a species Sword / Shield left out), else the first after it (a Gen 5 species
 * in a Gen 3 world).
 * @returns {number|null} null for a species no table has
 */
function tableGen(speciesId, gen) {
  for (let g = gen; g >= 1; g--) if (LEVEL_UP[g][speciesId]) return g;
  for (let g = gen + 1; g <= LAST_GEN; g++) if (LEVEL_UP[g][speciesId]) return g;
  return null;
}

/**
 * A species' row in a generation's table (`tableGen`), without the moves that generation doesn't have: a later one's
 * in a row read from its table, and in Gen 8 those Sword / Shield dropped (moves/moveLists.js has only their
 * list) that Brilliant Diamond / Shining Pearl still teach. Gen 9 goes by Scarlet / Violet's list.
 * @template T
 * @param {Record<number, Record<number, T[]>>} tables - by generation
 * @param {number} speciesId - National dex id
 * @param {number|object} generation
 * @param {(entry: T) => number} [moveOf] - the move id of a list's entry
 * @returns {T[]} ([] if none)
 */
export function learnsetRow(tables, speciesId, generation, moveOf = id => id) {
  const gen = Math.max(1, Math.min(genNumber(generation), LAST_GEN));
  const row = tables[tableGen(speciesId, gen)]?.[speciesId] ?? [];
  return row.filter(entry => getMoveDef(moveOf(entry), gen));
}
