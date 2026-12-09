import { genNumber, idiv } from './util.js';

/**
 * Stat stage multipliers as [numerator, denominator], index = stage + 6.
 * Gen 1/2: pokered data/battle/stat_modifiers.asm, pokecrystal data/battle/stat_multipliers.asm.
 * Gen 3+: pokeemerald gStatStageRatios.
 */
export const STAT_STAGE_RATIOS_GEN1_2 = Object.freeze([
  [25, 100], [28, 100], [33, 100], [40, 100], [50, 100], [66, 100], [1, 1],
  [15, 10], [2, 1], [25, 10], [3, 1], [35, 10], [4, 1],
]);
export const STAT_STAGE_RATIOS_GEN3 = Object.freeze([
  [10, 40], [10, 35], [10, 30], [10, 25], [10, 20], [10, 15], [10, 10],
  [15, 10], [20, 10], [25, 10], [30, 10], [35, 10], [40, 10],
]);

/**
 * Accuracy/evasion multipliers, index = stage + 6.
 * Gen 2: pokecrystal data/battle/accuracy_multipliers.asm; Gen 3: pokeemerald sAccuracyStageRatios.
 * (Gen 1 uses the ordinary stat table for accuracy.)
 */
export const ACCURACY_STAGE_RATIOS = Object.freeze([
  [33, 100], [36, 100], [43, 100], [50, 100], [60, 100], [75, 100], [1, 1],
  [133, 100], [166, 100], [2, 1], [233, 100], [133, 50], [3, 1],
]);

export const MIN_STAGE = -6;
export const MAX_STAGE = 6;

/** Clamp a stage to −6..+6. */
export const clampStage = stage => Math.max(MIN_STAGE, Math.min(MAX_STAGE, stage | 0));

/**
 * Stat stage ratio table for a generation.
 * @param {number|object} [generation=3]
 */
export function statStageTable(generation = 3) {
  return genNumber(generation) <= 2 ? STAT_STAGE_RATIOS_GEN1_2 : STAT_STAGE_RATIOS_GEN3;
}

/**
 * Apply a stat stage to a stat value.
 * Gen 1/2 clamp the result to 1..999 (in-battle stat recalculation);
 * Gen 3+ truncate with no cap.
 * @param {number} stat
 * @param {number} stage - −6..+6
 * @param {number|object} [generation=3]
 * @returns {number}
 */
export function applyStatStage(stat, stage, generation = 3) {
  const [num, den] = statStageTable(generation)[clampStage(stage) + 6];
  const value = idiv(stat * num, den);
  if (genNumber(generation) <= 2) return Math.max(1, Math.min(999, value));
  return value;
}

/**
 * Change a stage by `delta`, clamped. Returns the new stage and how much it actually moved.
 * @param {number} current
 * @param {number} delta
 * @returns {{stage:number, changed:number}}
 */
export function changeStage(current, delta) {
  const stage = clampStage(current + delta);
  return { stage, changed: stage - current };
}
