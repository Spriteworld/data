import { genNumber } from './util.js';

/**
 * Secondary effect chance roll (a move's `effectChance`, in percent).
 * Gen 1: pokered stores `percent + 1` (x*255/100 + 1) and checks rand(256) < value.
 * Gen 2: pokecrystal stores `percent` (x*255/100) and checks rand(256) < value.
 * Gen 3+: pokeemerald `Random() % 100 < chance`.
 * A chance of 0 or less never triggers; 100 or more always triggers (no roll).
 *
 * @param {number} chance - Percent
 * @param {{int:function(number, string=):number}} rng
 * @param {number|object} [generation=3]
 * @returns {boolean}
 */
export function rollEffectChance(chance, rng, generation = 3) {
  if (!(chance > 0)) return false;
  if (chance >= 100) return true;
  const gen = genNumber(generation);
  if (gen <= 2) {
    const threshold = Math.floor(chance * 255 / 100) + (gen === 1 ? 1 : 0);
    return rng.int(256, 'effectChance') < threshold;
  }
  return rng.int(100, 'effectChance') < chance;
}
