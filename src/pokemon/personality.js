/**
 * Personality value, original-trainer IDs and what the games derive from them: nature, gender, ability slot
 * and shininess. Checked against pokeemerald (`pokemon.c`: CreateBoxMon, GetNatureFromPersonality,
 * GetGenderFromSpeciesAndPersonality, IsShinyOtIdPersonality) and pokecrystal (`engine/gfx/color.asm`,
 * CheckShininess). See docs/StoredMon.md.
 */
import { NATURES } from './natures/definitions';
import { GENDERS } from '../genders';
import { genNumber } from '../mechanics/util.js';
import { feature } from '../mechanics/features.js';

/** Natures in pokeemerald's id order: `personality % 25` indexes it. */
export const NATURE_ORDER = Object.freeze(Object.values(NATURES).map(n => n.name));

/** Gen 2 shiny Attack DVs (pokecrystal CheckShininess: bit 1 of the Attack DV set). */
const GEN2_SHINY_ATTACK = new Set([2, 3, 6, 7, 10, 11, 14, 15]);

/**
 * Shiny threshold, out of 65536, from the `shinyRate` battle feature: `SHINY_ODDS` 8 (1 in 8192) in Gen 3–5,
 * 16 (1 in 4096) from Gen 6, unless the generation's features say otherwise.
 * @param {number|object} generation
 * @returns {number}
 */
export function shinyThreshold(generation) {
  return Math.round(65536 / feature(generation, 'shinyRate'));
}

/**
 * pokeemerald GET_SHINY_VALUE: `tid ^ sid ^ (personality >> 16) ^ (personality & 0xFFFF)`.
 * @param {number} tid - 16-bit public trainer ID
 * @param {number} sid - 16-bit secret ID
 * @param {number} personality - 32-bit
 * @returns {number} 0–65535; shiny when below `shinyThreshold`
 */
export function shinyValue(tid, sid, personality) {
  const p = personality >>> 0;
  return ((tid & 0xFFFF) ^ (sid & 0xFFFF) ^ (p >>> 16) ^ (p & 0xFFFF)) & 0xFFFF;
}

/** Nature name from a personality (Gen 3+: `personality % 25`). */
export function natureFromPersonality(personality) {
  return NATURE_ORDER[(personality >>> 0) % 25];
}

/**
 * pokeemerald's gender-ratio byte from a dex `gender` field: a fixed GENDERS value, or the female threshold
 * PERCENT_FEMALE(percent) = min(254, percent·255/100), truncated as the u8 field truncates it.
 * @param {string|Array<{name:string, ratio:number}>|undefined} field - dex `gender`
 * @returns {string|number|null} a GENDERS value when fixed, the 1–254 threshold, or null without data
 */
export function genderThreshold(field) {
  if (typeof field === 'string') return field;
  if (!Array.isArray(field) || !field.length) return null;
  if (field.some(g => g.name === GENDERS.GENDERLESS)) return GENDERS.GENDERLESS;
  const female = field.find(g => g.name === GENDERS.FEMALE)?.ratio ?? 0;
  if (female <= 0) return GENDERS.MALE;
  if (female >= 100) return GENDERS.FEMALE;
  return Math.min(254, Math.floor((female * 255) / 100));
}

/**
 * Gender from a personality (Gen 3+): female when the threshold is above the low byte.
 * @param {number} personality
 * @param {string|Array|undefined} field - dex `gender`
 * @returns {string|null} a GENDERS value, or null when the dex has no gender data
 */
export function genderFromPersonality(personality, field) {
  const t = genderThreshold(field);
  if (t == null || typeof t === 'string') return t;
  return t > ((personality >>> 0) & 0xFF) ? GENDERS.FEMALE : GENDERS.MALE;
}

/** Ability slot (0 or 1) from a personality: its lowest bit (pokeemerald CreateBoxMon). */
export function abilitySlotFromPersonality(personality) {
  return (personality >>> 0) & 1;
}

/** A stat block value by STATS key ('ATTACK') or stored key ('attack'). */
function statOf(block, stored, legacy) {
  return block?.[stored] ?? block?.[legacy];
}

/**
 * Whether a Pokémon is shiny, as the games work it out. Nothing stores a shiny flag.
 * - Gen 3+: from `personality` and the OT's `tid` / `sid` (see `shinyValue`).
 * - Gen 2: from the DVs (`ivs`, clamped to 15): Defense, Speed and Special 10, Attack 2, 3, 6, 7, 10, 11, 14 or 15.
 * - Gen 1: never.
 * A Gen 3+ spec without a personality or OT IDs (a hand-written test spec, an unmigrated save) falls back to its
 * `shiny` / `isShiny` flag.
 * @param {object} mon - a stored Pokémon (docs/StoredMon.md) or a battle spec
 * @param {number|object} [generation=3] - with features (`withFeatures`), their `shinyRate` counts
 * @returns {boolean}
 */
export function isShiny(mon, generation = 3) {
  if (!mon) return false;
  const gen = genNumber(generation);
  if (gen <= 1) return false;
  if (gen === 2) {
    const dv = (stored, legacy) => Math.min(15, statOf(mon.ivs, stored, legacy) ?? 0);
    const special = mon.ivs?.special ?? dv('spAttack', 'SPECIAL_ATTACK');
    return dv('defense', 'DEFENSE') === 10 && dv('speed', 'SPEED') === 10 && Math.min(15, special) === 10
      && GEN2_SHINY_ATTACK.has(dv('attack', 'ATTACK'));
  }
  if (mon.personality == null || mon.tid == null || mon.sid == null) return !!(mon.shiny ?? mon.isShiny);
  return shinyValue(mon.tid, mon.sid, mon.personality) < shinyThreshold(generation);
}

/**
 * Pick a personality that meets the constraints, as pokeemerald's CreateMonWithGenderNatureLetter re-rolls until
 * nature and gender match. A forced shiny solves the low half from the high half, so only nature and gender
 * need re-rolling.
 * @param {object} opts
 * @param {function():number} opts.rng16 - returns a 16-bit value
 * @param {number} opts.tid
 * @param {number} opts.sid
 * @param {boolean} [opts.shiny] - true: must be shiny; false: must not be; omitted: either
 * @param {string} [opts.nature] - NATURES name
 * @param {string} [opts.gender] - GENDERS value; ignored when the species' gender is fixed or unknown
 * @param {string|Array} [opts.genderField] - dex `gender`
 * @param {number|object} [opts.generation=3]
 * @param {number} [opts.maxTries=20000]
 * @returns {number|null} the personality, or null when no try matched (a stuck rng)
 */
export function solvePersonality({
  rng16, tid, sid, shiny, nature, gender, genderField, generation = 3, maxTries = 20000,
}) {
  const threshold = shinyThreshold(generation);
  const t = genderThreshold(genderField);
  const checkGender = gender != null && typeof t === 'number';
  for (let i = 0; i < maxTries; i++) {
    const hi = rng16() & 0xFFFF;
    let lo = rng16() & 0xFFFF;
    if (shiny === true) lo = ((tid ^ sid ^ hi) ^ (rng16() % threshold)) & 0xFFFF;
    const p = ((hi << 16) | lo) >>> 0;
    if (shiny === false && shinyValue(tid, sid, p) < threshold) continue;
    if (nature != null && natureFromPersonality(p) !== nature) continue;
    if (checkGender && genderFromPersonality(p, genderField) !== gender) continue;
    return p;
  }
  return null;
}
