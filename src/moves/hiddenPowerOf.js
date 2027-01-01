import { getMoveDef } from './moveDefs.js';
import { hiddenPower } from './attrs/powerAttrs.js';
import { genNumber } from '../mechanics/util.js';
import { isPhysicalMove } from '../mechanics/moveKind.js';

const NO_IVS = { hp: 0, attack: 0, defense: 0, speed: 0, spAttack: 0, spDefense: 0 };

/**
 * The type, power and category a Pokémon's Hidden Power has in battle, for menus to show (the move itself says Normal).
 * The category is by that type in Gen 2 and 3, and special from Gen 4 (or with the physicalSpecialSplit battle feature).
 * Reads IVs as a stored Pokémon has them: a missing one is 0, and Gen 2 caps them at 15 as DVs.
 *
 * @param {string|number} moveId - a move id or name
 * @param {object|null} ivs - {hp, attack, defense, speed, spAttack, spDefense}
 * @param {number|object} [generation=3] - a generation, or a withFeatures object with battle features
 * @param {string|null} [asType] - the type an ability gives it instead (Normalize)
 * @returns {{type: string, power: number, category: 'PHYSICAL'|'SPECIAL'}|null} null for any other move
 */
export function hiddenPowerOf(moveId, ivs, generation = 3, asType = null) {
  let def = null;
  try { def = getMoveDef(moveId, generation); } catch { return null; }
  if (def?.effect !== 'HIDDEN_POWER') return null;
  const max = genNumber(generation) <= 2 ? 15 : 31;
  const own = Object.fromEntries(Object.keys(NO_IVS).map(k => [k, Math.min(max, ivs?.[k] ?? 0)]));
  const { type: ownType, power } = hiddenPower(own, generation);
  const type = asType ?? ownType;
  return { type, power, category: isPhysicalMove(def.category, type, generation) ? 'PHYSICAL' : 'SPECIAL' };
}
