/**
 * Stat-stage multiplier tables for Gen 3.
 *
 * Index = stage + 6, so:
 *   stage -6 → index 0
 *   stage  0 → index 6
 *   stage +6 → index 12
 *
 * Formula for combat stats: (2 + max(0, stage)) / (2 - min(0, stage))
 */
export const STAT_STAGE_MULTIPLIERS = [
  2 / 8, // -6
  2 / 7, // -5
  2 / 6, // -4
  2 / 5, // -3
  2 / 4, // -2
  2 / 3, // -1
  2 / 2, //  0 → 1.0
  3 / 2, // +1
  4 / 2, // +2
  5 / 2, // +3
  6 / 2, // +4
  7 / 2, // +5
  8 / 2, // +6
];

/**
 * Accuracy / Evasion stage multipliers.
 * Combined stage used is (attacker accuracy stage) − (defender evasion stage), clamped to −6/+6.
 */
export const ACC_STAGE_MULTIPLIERS = [
  33 / 100,  // -6
  36 / 100,  // -5
  43 / 100,  // -4
  50 / 100,  // -3
  60 / 100,  // -2
  75 / 100,  // -1
  100 / 100, //  0
  133 / 100, // +1
  166 / 100, // +2
  200 / 100, // +3
  250 / 100, // +4
  300 / 100, // +5
  333 / 100, // +6
];

/**
 * Human-readable display name for each stat stage key.
 */
export const STAT_DISPLAY_NAMES = {
  ATTACK:          'Attack',
  DEFENSE:         'Defense',
  SPECIAL_ATTACK:  'Special Attack',
  SPECIAL_DEFENSE: 'Special Defense',
  SPEED:           'Speed',
  ACCURACY:        'Accuracy',
  EVASION:         'Evasion',
};
