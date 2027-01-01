import { levelUpTables, learnsetRow } from '../tables.js';

/**
 * Level-up learnsets for the battle engine, generated from the decomps
 * (scripts/gen-level-up-learnsets.mjs): Gen 1 pokered, Gen 2 pokecrystal, Gen 3 pokeemerald (pokefirered in FireRed and LeafGreen), Gen 4 pokeplatinum,
 * Gen 5 pokebw2, Gen 6–9 pokeemerald-expansion's lists (docs/BattleRules.md). A species its generation's game doesn't
 * have is read from the nearest one that does (../tables.js).
 */
/**
 * A species' level-up learnset in a generation. A generation object carrying a world dex
 * (`withFeatures(gen, features, dex)`) gives that world's learnset (docs/Dex.md).
 * @param {number} speciesId - National dex id
 * @param {number|object} [generation=3]
 * @param {string} [game] - A GAMES value: FireRed and LeafGreen have their own Gen 3 learnsets. A world dex uses its own game
 * @returns {Array<[number, number]>} [[level, moveId], ...] in the game's order ([] if none). Level 0 (Gen 7+): a
 *   move learned on evolving into the species
 */
export function getLevelUpLearnset(speciesId, generation = 3, game) {
  // A world dex (dex/dex.js) on the generation object has the world's learnsets.
  if (typeof generation === 'object' && generation?.dex?.getLevelUpLearnset) return generation.dex.getLevelUpLearnset(speciesId);
  return learnsetRow(levelUpTables(game), speciesId, generation, ([, move]) => move);
}

/**
 * The moves a species learns on reaching exactly `level`, in the game's order.
 * @param {number} speciesId - National dex id
 * @param {number} level
 * @param {number|object} [generation=3]
 * @param {string} [game] - As getLevelUpLearnset
 * @returns {number[]} move ids
 */
export function getLevelUpMoves(speciesId, level, generation = 3, game) {
  return getLevelUpLearnset(speciesId, generation, game).filter(([l]) => l === level).map(([, id]) => id);
}
