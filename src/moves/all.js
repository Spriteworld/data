/**
 * Combined move pool across all generations (Gen 1–8).
 *
 * When the same move appears in multiple generations the later-generation
 * entry wins, so stats reflect the most recent implementation.
 *
 * Exported as an object keyed by lowercase move name for O(1) lookup.
 */

import { MOVES as GEN_1_MOVES } from './gen_1.js';
import { MOVES as GEN_2_MOVES } from './gen_2.js';
import { MOVES as GEN_3_MOVES } from './gen_3.js';
import { MOVES as GEN_4_MOVES } from './gen_4.js';
import { MOVES as GEN_5_MOVES } from './gen_5.js';
import { MOVES as GEN_6_MOVES } from './gen_6.js';
import { MOVES as GEN_7_MOVES } from './gen_7.js';
import { MOVES as GEN_8_MOVES } from './gen_8.js';

// Merge all gens into a map keyed by name (later gens overwrite earlier entries),
// then convert to an array — matching the array shape every other gen file uses.
const _byName = {};

for (const move of [
  ...GEN_1_MOVES,
  ...GEN_2_MOVES,
  ...GEN_3_MOVES,
  ...GEN_4_MOVES,
  ...GEN_5_MOVES,
  ...GEN_6_MOVES,
  ...GEN_7_MOVES,
  ...GEN_8_MOVES,
]) {
  if (move.name && move.implemented !== false) _byName[move.name.toLowerCase()] = move;
}

export const MOVES = Object.values(_byName);
