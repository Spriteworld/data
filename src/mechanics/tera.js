import { normalizeKey } from './util.js';
import { stabMod } from './abilityDamage.js';
import { TYPES, NONE } from '../types/definitions.js';

// ─── Terastallization (Gen 9; the terastallization battle feature) ──────────
// Showdown sim/battle-actions.ts (getDamage, modifyDamage) and data/abilities.ts (Adaptability).

/** The Stellar Tera type: it keeps the Pokémon's own types and boosts each type's first hit. */
export const STELLAR = 'STELLAR';

/** Every Tera type: the eighteen types and Stellar. */
export const TERA_TYPES = Object.freeze([...Object.values(TYPES).filter(t => t !== NONE), STELLAR]);

const hasType = (types, type) => (types ?? []).some(t => normalizeKey(t) === type);

/**
 * STAB for an attacker, Terastallized or not, as [num, den], or null for no STAB.
 *
 * The attacker's `teraType` is the type it Terastallized into (null when it hasn't); `baseTypes` its
 * types from before (the species' types); `types` its types now ([teraType], or for Stellar the base types).
 * - Not Terastallized: ×1.5 for its types, ×2 with Adaptability (stabMod).
 * - Terastallized: ×1.5 for its Tera type and for its base types; ×2 when the Tera type is one of its base
 *   types. Adaptability works on its Tera type only: ×1.5 → ×2, ×2 → ×2.25.
 * - Stellar: each type's first damaging move (`stellarBoost`) gets ×2 for a base type, else ×4915/4096;
 *   after that a base type gets ×1.5 and other types nothing. Adaptability doesn't apply.
 *
 * @param {{types?:string[], baseTypes?:string[], teraType?:string|null, stellarBoost?:boolean}} attacker
 * @param {string} moveType
 * @param {Set<string>} abilities - The attacker's ability keys (abilitySet)
 * @returns {[number, number]|null}
 */
export function teraStabMod(attacker, moveType, abilities) {
  const type = normalizeKey(moveType);
  const tera = attacker.teraType ? normalizeKey(attacker.teraType) : null;
  if (!tera) return hasType(attacker.types, type) ? stabMod(abilities) : null;
  const base = attacker.baseTypes ?? attacker.types;
  const isStab = hasType(attacker.types, type) || hasType(base, type);
  if (tera === STELLAR) {
    if (attacker.stellarBoost) return isStab ? [2, 1] : [4915, 4096];
    return isStab ? [3, 2] : null;
  }
  let stab = isStab ? [3, 2] : null;
  if (tera === type && hasType(base, type)) stab = [2, 1];
  if (abilities.has('ADAPTABILITY') && tera === type) stab = stab[0] === 2 ? [9, 4] : [2, 1];
  return stab;
}

/**
 * A Terastallized attacker's moves of its types now (its Tera type; Stellar: its own types) with less than 60
 * power hit with 60: not moves with raised priority, multi-hit moves, or moves whose power is worked out in
 * battle from nothing (`variablePower`: Low Kick, Eruption …).
 *
 * @param {number} power - The move's power after its own power rules
 * @param {{teraType?:string|null, types?:string[]}} attacker
 * @param {{moveType:string, priority?:number, multiHit?:boolean, variablePower?:boolean}} move
 * @returns {number}
 */
export function teraPowerFloor(power, attacker, move) {
  if (!attacker.teraType || !(power > 0) || power >= 60) return power;
  if ((move.priority ?? 0) > 0 || move.multiHit || move.variablePower) return power;
  return hasType(attacker.types, normalizeKey(move.moveType)) ? 60 : power;
}
