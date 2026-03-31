import { gen_1, gen_2, gen_6 } from '../types';
import * as MOVE_TYPES from '../moves/definitions';
import * as TYPE_DEFS from '../types/definitions';
import { STATS } from '../stats';

/**
 * Physical move types in Gen 1–3.
 * In these generations the physical/special split is determined by the
 * attacking move's *type*, not by a per-move category field.
 * @type {Set<string>}
 */
const PHYSICAL_TYPES_GEN1_3 = new Set([
  TYPE_DEFS.NORMAL,
  TYPE_DEFS.FIGHTING,
  TYPE_DEFS.FLYING,
  TYPE_DEFS.POISON,
  TYPE_DEFS.GROUND,
  TYPE_DEFS.ROCK,
  TYPE_DEFS.BUG,
  TYPE_DEFS.GHOST,
  TYPE_DEFS.STEEL,
]);

/**
 * Returns effective move category for Gen 1–3 damage calculation.
 * STATUS moves remain STATUS; all others are resolved by move type.
 * @param {object} move
 * @return {string} MOVE_TYPES.PHYSICAL | MOVE_TYPES.SPECIAL | MOVE_TYPES.STATUS
 */
function categoryByType(move) {
  if (move.category === MOVE_TYPES.STATUS) return MOVE_TYPES.STATUS;
  return PHYSICAL_TYPES_GEN1_3.has(move.type) ? MOVE_TYPES.PHYSICAL : MOVE_TYPES.SPECIAL;
}

/**
 * Returns effective move category for Gen 4+ damage calculation.
 * Each move carries its own category field.
 * @param {object} move
 * @return {string}
 */
function categoryByMove(move) {
  return move.category;
}

/**
 * @typedef {object} GenerationConfig
 * @property {number}   gen             - Generation number (1–6)
 * @property {string}   name            - Human-readable generation name
 * @property {object}   typeChart       - Type effectiveness table (gen_1 | gen_2 | gen_6)
 * @property {number}   critMultiplier  - Damage multiplier applied on a critical hit
 * @property {number[]} critStages      - Crit-hit chance (%) indexed by stage (stage 1 = index 0)
 * @property {function(object): string} getCategory - Returns effective move category for damage calc
 * @property {function(object, number): boolean} [calcCritChance] - Optional generation-specific crit
 *   check. Receives (attacker, critLevel) and returns true if the attack is a critical hit.
 *   When absent, CalcDamage falls back to the critStages percentage table.
 */

/**
 * Gen 1 critical hit formula.
 * Base crit threshold T = floor(baseSpeed / 2); for high-crit moves (critLevel >= 2) T = min(255, T * 8).
 * Critical hit if floor(random(0, 256)) < T.
 * @param {object} attacker - BattlePokemon with getBaseStats()
 * @param {number} [critLevel=1]
 * @return {boolean}
 */
function gen1CritChance(attacker, critLevel = 1) {
  const baseStats = attacker.getBaseStats?.();
  const baseSpeed = (baseStats && baseStats[STATS.SPEED]) || 0;
  let T = Math.floor(baseSpeed / 2);
  if (critLevel >= 2) T = Math.min(255, T * 8);
  return Math.floor(Math.random() * 256) < T;
}

/** @type {GenerationConfig} */
export const GEN_1 = {
  gen: 1,
  name: 'Generation I',
  typeChart: gen_1,
  critMultiplier: 2,
  critStages: [6.25, 12.5, 25.0, 33.3, 50.0],
  getCategory: categoryByType,
  calcCritChance: gen1CritChance,
};

/** @type {GenerationConfig} */
export const GEN_2 = {
  gen: 2,
  name: 'Generation II',
  typeChart: gen_2,
  critMultiplier: 2,
  critStages: [6.25, 12.5, 25.0, 33.3, 50.0],
  getCategory: categoryByType,
};

/**
 * Generation III — type chart is identical to Gen 2 (no Fairy type).
 * Physical/special split still determined by move type.
 * @type {GenerationConfig}
 */
export const GEN_3 = {
  gen: 3,
  name: 'Generation III',
  typeChart: gen_2,
  critMultiplier: 2,
  critStages: [6.25, 12.5, 25.0, 33.3, 50.0],
  getCategory: categoryByType,
};

/**
 * Generation IV — introduces per-move physical/special category.
 * Type chart remains the same as Gen 2/3 (no Fairy).
 * @type {GenerationConfig}
 */
export const GEN_4 = {
  gen: 4,
  name: 'Generation IV',
  typeChart: gen_2,
  critMultiplier: 2,
  critStages: [6.25, 12.5, 25.0, 33.3, 50.0],
  getCategory: categoryByMove,
};

/** @type {GenerationConfig} */
export const GEN_5 = {
  gen: 5,
  name: 'Generation V',
  typeChart: gen_2,
  critMultiplier: 2,
  critStages: [6.25, 12.5, 25.0, 33.3, 50.0],
  getCategory: categoryByMove,
};

/**
 * Generation VI — adds Fairy type, reduces crit multiplier from 2× to 1.5×,
 * and collapses crit stages to three tiers.
 * @type {GenerationConfig}
 */
export const GEN_6 = {
  gen: 6,
  name: 'Generation VI',
  typeChart: gen_6,
  critMultiplier: 1.5,
  critStages: [6.25, 12.5, 50.0],
  getCategory: categoryByMove,
};

/** @type {Object.<string, GenerationConfig>} */
export const GENERATIONS = { GEN_1, GEN_2, GEN_3, GEN_4, GEN_5, GEN_6 };

/**
 * National Pokédex ID ranges for each generation.
 * `min` and `max` are inclusive nat_dex_ids of Pokémon *introduced* in that generation.
 * @type {Object.<number, {min: number, max: number}>}
 */
export const GENERATION_RANGES = {
  1: { min: 1,   max: 151 },
  2: { min: 152, max: 251 },
  3: { min: 252, max: 386 },
  4: { min: 387, max: 493 },
  5: { min: 494, max: 649 },
  6: { min: 650, max: 721 },
  7: { min: 722, max: 809 },
  8: { min: 810, max: 905 },
  9: { min: 906, max: 1025 },
};
