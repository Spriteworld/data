import { TUTOR_LEARNSET as GEN_2 } from './gen2.js';
import { TUTOR_LEARNSET as GEN_3 } from './gen3.js';
import { TUTOR_LEARNSET as GEN_4 } from './gen4.js';
import { TUTOR_LEARNSET as GEN_5 } from './gen5.js';
import { TUTOR_LEARNSET as GEN_6 } from './gen6.js';
import { TUTOR_LEARNSET as GEN_7 } from './gen7.js';
import { TUTOR_LEARNSET as GEN_8 } from './gen8.js';
import { learnsetRow } from '../tables.js';

/**
 * Move tutor learnsets, generated from the decomps (scripts/gen-tutor-learnsets.mjs), a table per generation
 * (docs/BattleRules.md). Gen 1 and Scarlet / Violet have no tutors.
 */
const TABLES = { 2: GEN_2, 3: GEN_3, 4: GEN_4, 5: GEN_5, 6: GEN_6, 7: GEN_7, 8: GEN_8 };

/**
 * The move ids of the tutor moves a species can learn. A generation object carrying a world dex gives that world's list.
 * @param {number} speciesId - National dex id
 * @param {number|object} [generation=3]
 * @returns {number[]} ([] if none)
 */
export function getTutorLearnset(speciesId, generation = 3) {
  if (typeof generation === 'object' && generation?.dex?.getTutorLearnset) return generation.dex.getTutorLearnset(speciesId);
  return learnsetRow(TABLES, speciesId, generation);
}

/**
 * Whether a move tutor can teach a species a move.
 * @param {number} speciesId - National dex id
 * @param {number} moveId
 * @param {number|object} [generation=3]
 * @returns {boolean}
 */
export function canLearnFromTutor(speciesId, moveId, generation = 3) {
  return getTutorLearnset(speciesId, generation).includes(moveId);
}
