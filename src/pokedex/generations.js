import { gen_1, gen_2, gen_3, gen_6 } from '../types';
import { PHYSICAL_TYPES_GEN1_3 } from '../mechanics/util.js';

/**
 * Physical move types in Gen 1–3: there the physical/special split is decided by the move's
 * *type*, not a per-move category. The one Set lives in mechanics/util.js; re-exported here.
 * Whether a move is physical: mechanics/moveKind.js `isPhysicalMove`.
 * @type {Set<string>}
 */
export { PHYSICAL_TYPES_GEN1_3 };

/**
 * Per-generation configs (GEN_1…GEN_9) and the national dex range each generation
 * introduced. Game → generation / dex lookups live in ./utilities/games.js.
 */

/**
 * @typedef {object} GenerationConfig
 * @property {number}   gen             - Generation number (1–9)
 * @property {string}   name            - Human-readable generation name
 * @property {object}   typeChart       - Type chart module (gen_1 | gen_2 | gen_3 | gen_6): TYPES, IMMUNITY/RESIST/STRENGTH, and for Gen 1–3 the ordered MATCHUPS + FORESIGHT_INDEX
 * Crit odds are mechanics/crit.js (`getCritChance`, driven by the `critStages` battle feature).
 * Rules a world can change (abilities, crit and spread multipliers, cartridge bugs …) are battle features
 * (mechanics/features.js), not fields here.
 */

/** @type {GenerationConfig} */
export const GEN_1 = {
  gen: 1,
  name: 'Generation I',
  typeChart: gen_1,
};

/** @type {GenerationConfig} */
export const GEN_2 = {
  gen: 2,
  name: 'Generation II',
  typeChart: gen_2,
};

/**
 * Generation III — type chart is identical to Gen 2 (no Fairy type).
 * Physical/special split still determined by move type.
 * @type {GenerationConfig}
 */
export const GEN_3 = {
  gen: 3,
  name: 'Generation III',
  typeChart: gen_3,
};

/**
 * Generation IV — introduces per-move physical/special category.
 * Type chart remains the same as Gen 2/3 (no Fairy).
 * @type {GenerationConfig}
 */
export const GEN_4 = {
  gen: 4,
  name: 'Generation IV',
  typeChart: gen_3,
};

/** @type {GenerationConfig} */
export const GEN_5 = {
  gen: 5,
  name: 'Generation V',
  typeChart: gen_3,
};

/**
 * Generation VI — adds the Fairy type.
 * @type {GenerationConfig}
 */
export const GEN_6 = {
  gen: 6,
  name: 'Generation VI',
  typeChart: gen_6,
};

/**
 * Generation VII — same type chart as Gen 6. Introduces Z-Moves.
 * @type {GenerationConfig}
 */
export const GEN_7 = {
  gen: 7,
  name: 'Generation VII',
  typeChart: gen_6,
};

/**
 * Generation VIII — same type chart as Gen 6. Introduces Dynamax.
 * @type {GenerationConfig}
 */
export const GEN_8 = {
  gen: 8,
  name: 'Generation VIII',
  typeChart: gen_6,
};

/**
 * Generation IX — same type chart as Gen 6. Introduces Terastallization.
 * @type {GenerationConfig}
 */
export const GEN_9 = {
  gen: 9,
  name: 'Generation IX',
  typeChart: gen_6,
};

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
