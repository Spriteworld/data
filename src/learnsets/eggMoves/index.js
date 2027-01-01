import { EGG_MOVES as GEN_2 } from './gen2.js';
import { EGG_MOVES as GEN_3 } from './gen3.js';
import { EGG_MOVES as GEN_4 } from './gen4.js';
import { EGG_MOVES as GEN_5 } from './gen5.js';
import { EGG_MOVES as GEN_6 } from './gen6.js';
import { EGG_MOVES as GEN_7 } from './gen7.js';
import { EGG_MOVES as GEN_8 } from './gen8.js';
import { EGG_MOVES as GEN_9 } from './gen9.js';
import { learnsetRow } from '../tables.js';

const TABLES = { 2: GEN_2, 3: GEN_3, 4: GEN_4, 5: GEN_5, 6: GEN_6, 7: GEN_7, 8: GEN_8, 9: GEN_9 }; // no breeding in Gen 1

/**
 * The moves an egg of this species can take from its father, in the game's order. Generated from the decomps
 * (scripts/gen-egg-moves.mjs), a table per generation (docs/BattleRules.md). A generation object carrying a world dex (`withFeatures(gen, features, dex)`) gives that world's list (docs/Dex.md).
 * @param {number} speciesId - National dex id
 * @param {number|object} [generation=3]
 * @returns {number[]} ([] if none, as for every species that isn't the first of its family)
 */
export function getEggMoves(speciesId, generation = 3) {
  if (typeof generation === 'object' && generation?.dex?.getEggMoves) return generation.dex.getEggMoves(speciesId);
  return learnsetRow(TABLES, speciesId, generation);
}
