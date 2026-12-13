import { feature } from './features.js';
import { isPhysicalType, normalizeKey } from './util.js';

/**
 * Whether a damaging move is physical: by its category with the physicalSpecialSplit battle
 * feature (Gen 4+ by default), by its type before the split (pokeemerald IS_TYPE_PHYSICAL).
 * The one rule for damage, Hustle, the Counter / Mirror Coat records and abilities' contact-free
 * checks. Pass the move's type at use (Hidden Power, Weather Ball …).
 * @param {string|null|undefined} category - 'PHYSICAL' | 'SPECIAL' (falls back to the type when missing)
 * @param {string} type - the move's type at use
 * @param {object|number} generation - a GEN_N config or generation number
 * @returns {boolean}
 */
export function isPhysicalMove(category, type, generation) {
  if (feature(generation, 'physicalSpecialSplit') && category) return normalizeKey(category) === 'PHYSICAL';
  return !!type && isPhysicalType(type);
}
