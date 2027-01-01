import { applyStatStage } from './statStages.js';
import { genNumber, hasStatus, idiv, is, normalizeKey } from './util.js';
import { feature } from './features.js';
import { applyBadgeBoost } from './badges.js';
import { abilitySet, readStage } from './abilityDamage.js';
import { isIcy, isRainy, isSunny, weatherFor } from '../weather.js';

/**
 * Turn order.
 *
 * Gen 1 (pokered): priority (Quick Attack +1, Counter −1), then battle Speed (staged,
 *   badge ×9/8, paralysis ¼), ties 50/50.
 * Gen 2 (pokecrystal DetermineMoveOrder): priority, then Quick Claw (rand(256) < param),
 *   then Speed, ties 50/50.
 * Gen 3 (pokeemerald GetWhoStrikesFirst): priority, then speed = stat × Swift Swim /
 *   Chlorophyll ×2 × stage ratio, badge ×1.1, Macho Brace ½, paralysis ¼, Quick Claw
 *   (turnRandom < 0xFFFF·param/100 → moves first), ties Random() & 1.
 * Gen 4 / 5 abilities (always on): Sand Rush in sandstorm and Unburden (item used) ×2, Quick Feet ×1.5
 *   while statused (paralysis then doesn't cut Speed), Slow Start ×½ while it runs, Simple doubling the
 *   stage read up to abilityGen 4. Prankster (+1 priority for status moves, `abilityPriority`) and Stall
 *   (`last`: after everything else in its priority bracket, `goesFirst`) are part of the order.
 */

/**
 * @typedef {object} SpeedParams
 * @property {number}  speed        - Unmodified Speed stat
 * @property {number}  [speedStage]
 * @property {string}  [status]
 * @property {string}  [ability]
 * @property {string}  [holdEffect]  - 'QUICK_CLAW', 'MACHO_BRACE'
 * @property {number}  [holdParam]
 * @property {{speed?:number}} [badgeBoost] - Badge boost counts (player side; mechanics/badges.js)
 * @property {boolean} [slowStart]   - Slow Start's five turns are running
 * @property {boolean} [unburden]    - Unburden is active (the holder's item was used or lost)
 * @property {boolean} [tailwind]    - Tailwind blows on its side
 * @property {boolean} [swamp]       - Its side is in a swamp (Grass Pledge with Water Pledge)
 */

/**
 * Effective Speed for ordering (Quick Claw excluded).
 * @param {SpeedParams} b
 * @param {number|object} [generation=3]
 * @param {{weather?:string}} [field] - Effective weather (null when suppressed)
 * @returns {number}
 */
export function getEffectiveSpeed(b, generation = 3, field = {}) {
  const gen = genNumber(generation);
  const paralyzed = hasStatus(b.status, 'PARALYZE');
  // Paralysis quarters Speed; halves it with the useModernParalysisSpeed battle feature (Gen 7+).
  const modernPara = feature(generation, 'useModernParalysisSpeed');
  if (gen <= 2) {
    // Badge boost on the staged Speed, before paralysis (pokered / pokecrystal stat recalculation).
    let s = applyBadgeBoost(applyStatStage(b.speed, b.speedStage ?? 0, gen), b.badgeBoost?.speed, generation);
    if (paralyzed) s = Math.max(1, s >> (modernPara ? 1 : 2));
    return s;
  }
  // A Utility Umbrella holder is out of sun and rain; Slush Rush (Gen 7) runs in hail or snow.
  const weather = weatherFor(field.weather, b.holdEffect);
  const ab = abilitySet(b.ability);
  const mult = (ab.has('SWIFT_SWIM') && isRainy(weather)) || (ab.has('CHLOROPHYLL') && isSunny(weather))
    || (ab.has('SAND_RUSH') && normalizeKey(weather) === 'SANDSTORM') || (ab.has('SLUSH_RUSH') && isIcy(weather))
    || (ab.has('UNBURDEN') && b.unburden) ? 2 : 1;
  let s = applyStatStage(b.speed * mult, readStage(b.speedStage ?? 0, ab, new Set(), generation), gen);
  // Badge boost after the stage, before Macho Brace (pokeemerald GetWhoStrikesFirst).
  s = applyBadgeBoost(s, b.badgeBoost?.speed, generation);
  const quickFeet = ab.has('QUICK_FEET') && hasStatus(b.status);
  if (quickFeet) s = idiv(s * 3, 2);
  if (ab.has('SLOW_START') && b.slowStart) s = idiv(s, 2);
  if (is(b.holdEffect, 'MACHO_BRACE')) s = idiv(s, 2);
  if (paralyzed && !quickFeet) s = idiv(s, modernPara ? 2 : 4);
  if (b.tailwind) s *= 2;
  if (b.swamp) s = idiv(s, 4);
  return s;
}

/**
 * Whether Quick Claw activates this turn.
 * Gen 2: own roll, rand(256) < param (60). Gen 3: the turn's shared random number
 * (`turnRandom`, 0..65535) < 0xFFFF·param/100 (param 20).
 * @param {SpeedParams} b
 * @param {{int:function(number):number}} rng
 * @param {number|object} [generation=3]
 * @param {number} [turnRandom] - Gen 3 gRandomTurnNumber; rolled from rng if omitted
 */
export function rollQuickClaw(b, rng, generation = 3, turnRandom) {
  const gen = genNumber(generation);
  if (!is(b.holdEffect, 'QUICK_CLAW')) return false;
  if (gen <= 2) return rng.int(256) < (b.holdParam ?? 60);
  const r = turnRandom ?? rng.int(65536);
  return r < idiv(0xffff * (b.holdParam ?? 20), 100);
}

/**
 * Sort actions into execution order. Each action needs `priority`, `speed`
 * (effective) and optionally `quickClaw` (already rolled). Exact ties are broken
 * with `rng.int(2)`, consumed only when a tie is compared.
 * @template {{priority:number, speed:number, quickClaw?:boolean}} T
 * @param {T[]} actions
 * @param {{int:function(number):number}} rng
 * @returns {T[]} new array, first to act first
 */
export function orderActions(actions, rng) {
  const out = [...actions];
  // Insertion sort: stable, and each tie is resolved by one coin flip like the games' bubble sort.
  for (let i = 1; i < out.length; i++) {
    for (let j = i; j > 0 && goesFirst(out[j], out[j - 1], rng); j--) {
      [out[j], out[j - 1]] = [out[j - 1], out[j]];
    }
  }
  return out;
}

/**
 * The priority an ability adds to a move: Prankster +1 for status moves (Gen 5).
 * @param {string|string[]} ability
 * @param {{category?: string}} move
 * @returns {number}
 */
export function abilityPriority(ability, move) {
  return abilitySet(ability).has('PRANKSTER') && normalizeKey(move?.category) === 'STATUS' ? 1 : 0;
}

/**
 * Whether `a` acts before `b`. Within a priority bracket an action flagged `last` (Stall) goes after
 * the others, Quick Claw or not; two `last` actions compare as usual.
 */
export function goesFirst(a, b, rng) {
  if (a.priority !== b.priority) return a.priority > b.priority;
  if (!!a.last !== !!b.last) return !a.last;
  if (!!a.quickClaw !== !!b.quickClaw) return !!a.quickClaw;
  if (a.speed !== b.speed) return a.speed > b.speed;
  return rng.int(2) === 0;
}
