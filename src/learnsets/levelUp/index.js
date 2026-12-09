import { genNumber } from '../../mechanics/util.js';
import { LEARNSET as GEN_1 } from './gen1.js';
import { LEARNSET as GEN_2 } from './gen2.js';
import { LEARNSET as GEN_3 } from './gen3.js';

/**
 * Level-up learnsets for the battle engine, generated from the decomps
 * (scripts/gen-level-up-learnsets.mjs): Gen 1 pokered, Gen 2 pokecrystal, Gen 3 pokeemerald.
 * Gen 4+ use the Gen 3 table until a later generation's is added.
 */
const TABLES = { 1: GEN_1, 2: GEN_2, 3: GEN_3 };

/**
 * A species' level-up learnset in a generation. A generation object carrying a world dex
 * (`withFeatures(gen, features, dex)`) gives that world's learnset (docs/Dex.md).
 * @param {number} speciesId - National dex id
 * @param {number|object} [generation=3]
 * @returns {Array<[number, number]>} [[level, moveId], ...] in the game's order ([] if none)
 */
export function getLevelUpLearnset(speciesId, generation = 3) {
  // A world dex (dex/dex.js) on the generation object has the world's learnsets.
  if (typeof generation === 'object' && generation?.dex?.getLevelUpLearnset) return generation.dex.getLevelUpLearnset(speciesId);
  const gen = Math.min(3, Math.max(1, genNumber(generation)));
  return TABLES[gen][speciesId] ?? [];
}

/**
 * The moves a species learns on reaching exactly `level`, in the game's order.
 * @param {number} speciesId - National dex id
 * @param {number} level
 * @param {number|object} [generation=3]
 * @returns {number[]} move ids
 */
export function getLevelUpMoves(speciesId, level, generation = 3) {
  return getLevelUpLearnset(speciesId, generation).filter(([l]) => l === level).map(([, id]) => id);
}
