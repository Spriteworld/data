import { getMoveDef } from '../../moves/moveDefs.js';
import { ITEM_CATALOG_GEN3 } from '../../items/catalog/gen_3.js';
import { MACHINE_LEARNSET as GEN_1 } from './gen1.js';
import { MACHINE_LEARNSET as GEN_2 } from './gen2.js';
import { MACHINE_LEARNSET as GEN_3 } from './gen3.js';
import { MACHINE_LEARNSET as GEN_4 } from './gen4.js';
import { MACHINE_LEARNSET as GEN_5 } from './gen5.js';
import { MACHINE_LEARNSET as GEN_6 } from './gen6.js';
import { MACHINE_LEARNSET as GEN_7 } from './gen7.js';
import { MACHINE_LEARNSET as GEN_8 } from './gen8.js';
import { MACHINE_LEARNSET as GEN_9 } from './gen9.js';
import { learnsetRow } from '../tables.js';

/**
 * TM / HM learnsets: which machines a species can learn, generated from the decomps
 * (scripts/gen-machine-learnsets.mjs), a table per generation (docs/BattleRules.md). The item catalogue (items/catalog)
 * has only the Gen 3 machines, so `machineMove` knows no other generation's TM numbers.
 */
const TABLES = { 1: GEN_1, 2: GEN_2, 3: GEN_3, 4: GEN_4, 5: GEN_5, 6: GEN_6, 7: GEN_7, 8: GEN_8, 9: GEN_9 };

/**
 * The move ids of the TMs and HMs a species can learn, in machine order up to Gen 5. A generation object carrying a world dex
 * (`withFeatures(gen, features, dex)`) gives that world's list (docs/Dex.md: a species made `from` another learns
 * what that one does).
 * @param {number} speciesId - National dex id
 * @param {number|object} [generation=3]
 * @returns {number[]} ([] if none)
 */
export function getMachineLearnset(speciesId, generation = 3) {
  if (typeof generation === 'object' && generation?.dex?.getMachineLearnset) return generation.dex.getMachineLearnset(speciesId);
  return learnsetRow(TABLES, speciesId, generation);
}

/**
 * Whether a species can learn a move from a TM or HM.
 * @param {number} speciesId - National dex id
 * @param {number} moveId
 * @param {number|object} [generation=3]
 * @returns {boolean}
 */
export function canLearnMachine(speciesId, moveId, generation = 3) {
  return getMachineLearnset(speciesId, generation).includes(moveId);
}

/**
 * The move a TM or HM item teaches (the catalogue's `move`), as a national move id.
 * @param {string} itemId - 'tm24_thunderbolt', 'hm01_cut'
 * @param {number|object} [generation=3]
 * @returns {number|null} null for an item that isn't a machine
 */
export function machineMove(itemId, generation = 3) {
  const move = ITEM_CATALOG_GEN3[itemId]?.move;
  return move ? getMoveDef(move, generation)?.id ?? null : null;
}
