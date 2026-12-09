import { feature } from './features.js';
import { hasStatus, normalizeKey } from './util.js';
import { isSunny, weatherFor, WEATHER } from '../weather.js';

// ═══ Ability damage modifiers (Gen 4 / Gen 5 abilities) ═════════════════════
// The Gen 3 abilities that change damage (Huge Power, Thick Fat, Guts …) stay inline in calcDamageGen3,
// in pokeemerald's order. The Gen 4 / Gen 5 ones are listed here as [num, den] fractions and applied at the
// matching step of whichever formula runs: the Gen 3 formula with integer division (idiv) at each step,
// the modern one with Math.floor. They are not the Gen 5+ 4096-based chained modifiers.

/** Abilities that let their holder's moves ignore the target's ignorable abilities. */
export const MOLD_BREAKERS = new Set(['MOLD_BREAKER', 'TURBOBLAZE', 'TERAVOLT']);

/**
 * Abilities a Mold Breaker / Turboblaze / Teravolt user ignores on its target, for Gen 3–5 abilities
 * (PokeRogue's `.ignorable()` list; Bulbapedia "Mold Breaker").
 */
export const IGNORABLE_ABILITIES = new Set([
  'BATTLE_ARMOR', 'STURDY', 'DAMP', 'LIMBER', 'SAND_VEIL', 'VOLT_ABSORB', 'WATER_ABSORB', 'OBLIVIOUS', 'INSOMNIA',
  'IMMUNITY', 'FLASH_FIRE', 'SHIELD_DUST', 'OWN_TEMPO', 'SUCTION_CUPS', 'WONDER_GUARD', 'LEVITATE', 'CLEAR_BODY',
  'LIGHTNING_ROD', 'ILLUMINATE', 'INNER_FOCUS', 'MAGMA_ARMOR', 'WATER_VEIL', 'SOUNDPROOF', 'THICK_FAT', 'KEEN_EYE',
  'HYPER_CUTTER', 'STICKY_HOLD', 'MARVEL_SCALE', 'VITAL_SPIRIT', 'WHITE_SMOKE', 'SHELL_ARMOR', 'TANGLED_FEET',
  'MOTOR_DRIVE', 'SNOW_CLOAK', 'HEATPROOF', 'SIMPLE', 'DRY_SKIN', 'LEAF_GUARD', 'UNAWARE', 'FILTER', 'STORM_DRAIN',
  'SOLID_ROCK', 'FLOWER_GIFT', 'CONTRARY', 'FRIEND_GUARD', 'HEAVY_METAL', 'LIGHT_METAL', 'MULTISCALE', 'TELEPATHY',
  'OVERCOAT', 'BIG_PECKS', 'WONDER_SKIN', 'MAGIC_BOUNCE', 'SAP_SIPPER',
]);

/** An ability input (a key, or a list of the ability and the PokeRogue passive) as a Set of normalised keys. */
export const abilitySet = ability => new Set((Array.isArray(ability) ? ability : [ability]).map(normalizeKey).filter(Boolean));

/** Whether an ability set (or key / list) holds a Mold Breaker. */
export const hasMoldBreaker = ability => [...(ability instanceof Set ? ability : abilitySet(ability))].some(a => MOLD_BREAKERS.has(a));

/**
 * The target's abilities as the attacker's move sees them: a Mold Breaker attacker drops the ignorable ones.
 * @param {Set<string>} attacker
 * @param {Set<string>} defender
 * @returns {Set<string>}
 */
export function targetAbilities(attacker, defender) {
  if (!hasMoldBreaker(attacker)) return defender;
  return new Set([...defender].filter(a => !IGNORABLE_ABILITIES.has(a)));
}

/**
 * A stat stage as a damage or accuracy calc reads it: Simple doubles it (capped at ±6) up to abilityGen 4
 * (Gen 5 doubles the change instead, `abilityStatDelta`); Unaware on the other side ignores it.
 * @param {number} value - the stored stage
 * @param {Set<string>} holder - abilities of the side whose stage it is
 * @param {Set<string>} other - abilities of the other side (already Mold-Breaker-filtered when it's the target)
 * @param {number|object} generation
 */
export function readStage(value, holder, other, generation) {
  if (other.has('UNAWARE')) return 0;
  if (holder.has('SIMPLE') && feature(generation, 'abilityGen') <= 4) return Math.max(-6, Math.min(6, value * 2));
  return value;
}

/**
 * A stat stage change after the holder's ability: Contrary inverts it (Gen 5); Simple doubles it at abilityGen 5+.
 * @param {number} delta
 * @param {string|string[]} ability
 * @param {number|object} generation
 */
export function abilityStatDelta(delta, ability, generation) {
  const set = abilitySet(ability);
  let d = delta;
  if (set.has('SIMPLE') && feature(generation, 'abilityGen') >= 5) d *= 2;
  if (set.has('CONTRARY')) d = -d;
  return d;
}

/** Recoil move effects (Reckless). */
const RECOIL_EFFECTS = new Set(['RECOIL', 'DOUBLE_EDGE', 'RECOIL_IF_MISS', 'RECOIL_33', 'RECOIL_50', 'RECOIL_33_STATUS']);

/**
 * What the modifiers read, built once per hit.
 * @typedef {object} AbilityDamageView
 * @property {Set<string>} a - attacker abilities
 * @property {Set<string>} d - defender abilities (Mold-Breaker-filtered)
 * @property {string} type - move type (normalised)
 * @property {boolean} physical
 * @property {object} input - the DamageInput
 */

/**
 * The Gen 4 / 5 base-power multipliers: Technician, Iron Fist, Reckless, Rivalry, Heatproof, Dry Skin,
 * Sheer Force, Analytic, Sand Force, Toxic Boost, Flare Boost.
 * @param {AbilityDamageView} v
 * @returns {number[][]} [num, den] pairs
 */
export function abilityPowerMods(v) {
  const { a, d, type, physical, input } = v;
  const A = input.attacker;
  const D = input.defender;
  const weather = normalizeKey(input.field?.weather);
  const mods = [];
  if (a.has('TECHNICIAN') && input.power <= 60) mods.push([3, 2]);
  if (a.has('IRON_FIST') && input.punch) mods.push([6, 5]);
  if (a.has('RECKLESS') && (input.recoil || RECOIL_EFFECTS.has(normalizeKey(input.moveEffect)))) mods.push([6, 5]);
  if (a.has('RIVALRY') && A.gender && D.gender && A.gender !== 'GENDERLESS' && D.gender !== 'GENDERLESS') {
    mods.push(A.gender === D.gender ? [5, 4] : [3, 4]);
  }
  if (a.has('SHEER_FORCE') && input.sheerForce) mods.push([13, 10]);
  if (a.has('ANALYTIC') && input.lastToMove) mods.push([13, 10]);
  if (a.has('SAND_FORCE') && weather === WEATHER.SANDSTORM && ['ROCK', 'GROUND', 'STEEL'].includes(type)) mods.push([13, 10]);
  if (a.has('TOXIC_BOOST') && physical && (hasStatus(A.status, 'POISON') || hasStatus(A.status, 'TOXIC'))) mods.push([3, 2]);
  if (a.has('FLARE_BOOST') && !physical && hasStatus(A.status, 'BURN')) mods.push([3, 2]);
  if (d.has('HEATPROOF') && type === 'FIRE') mods.push([1, 2]);
  if (d.has('DRY_SKIN') && type === 'FIRE') mods.push([5, 4]);
  return mods;
}

/**
 * The Gen 4 / 5 attacking-stat multipliers: Solar Power, Flower Gift (holder or ally, in sun), Slow Start,
 * Defeatist.
 * @param {AbilityDamageView} v
 * @returns {number[][]}
 */
export function abilityAttackMods(v) {
  const { a, physical, input } = v;
  const A = input.attacker;
  // Solar Power and Flower Gift read the attacker's weather: a Utility Umbrella holder is out of the sun.
  const sun = isSunny(weatherFor(input.field?.weather, A.holdEffect));
  const mods = [];
  if (!physical && sun && a.has('SOLAR_POWER')) mods.push([3, 2]);
  if (physical && sun && (a.has('FLOWER_GIFT') || abilitySet(A.allyAbilities).has('FLOWER_GIFT'))) mods.push([3, 2]);
  if (physical && a.has('SLOW_START') && A.slowStart) mods.push([1, 2]);
  if (a.has('DEFEATIST') && A.maxHp && A.hp * 2 <= A.maxHp) mods.push([1, 2]);
  return mods;
}

/**
 * The Gen 4 / 5 defending-stat multipliers: Flower Gift (holder or ally, in sun) on Sp. Def.
 * @param {AbilityDamageView} v
 * @returns {number[][]}
 */
export function abilityDefenseMods(v) {
  const { d, physical, input } = v;
  const D = input.defender;
  const sun = isSunny(weatherFor(input.field?.weather, D.holdEffect));
  // An ally's Flower Gift is ignored by Mold Breaker too (it is the ally's ability, not the target's).
  const allyGift = !hasMoldBreaker(v.a) && abilitySet(D.allyAbilities).has('FLOWER_GIFT');
  if (!physical && sun && (d.has('FLOWER_GIFT') || allyGift)) return [[3, 2]];
  return [];
}

/**
 * The Gen 4 / 5 final multipliers, after the type rows: Tinted Lens, Filter / Solid Rock, Multiscale,
 * Friend Guard (an ally's), Sniper (an extra ×1.5 on a crit).
 * @param {AbilityDamageView} v
 * @param {number} effectiveness - product of the type rows
 * @returns {number[][]}
 */
export function abilityFinalMods(v, effectiveness) {
  const { a, d, input } = v;
  const D = input.defender;
  const mods = [];
  if (a.has('SNIPER') && input.isCrit) mods.push([3, 2]);
  if (a.has('TINTED_LENS') && effectiveness > 0 && effectiveness < 1) mods.push([2, 1]);
  if ((d.has('FILTER') || d.has('SOLID_ROCK')) && effectiveness > 1) mods.push([3, 4]);
  if (d.has('MULTISCALE') && D.maxHp && D.hp >= D.maxHp) mods.push([1, 2]);
  if (!hasMoldBreaker(a) && abilitySet(D.allyAbilities).has('FRIEND_GUARD')) mods.push([3, 4]);
  return mods;
}

/** STAB as [num, den]: ×2 with Adaptability, else ×1.5. */
export const stabMod = a => (a.has('ADAPTABILITY') ? [2, 1] : [3, 2]);

/**
 * Apply [num, den] fractions in order with a rounding function.
 * @param {number} value
 * @param {number[][]} mods
 * @param {function(number, number): number} div - (numerator, denominator) → integer
 */
export function applyMods(value, mods, div) {
  return mods.reduce((n, [num, den]) => div(n * num, den), value);
}
