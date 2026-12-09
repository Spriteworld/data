import { genNumber, idiv, normalizeKey } from './util.js';
import { feature } from './features.js';

/**
 * Non-volatile status and confusion rules per generation.
 * Sources: pokered engine/battle/{core,effects}.asm, pokecrystal engine/battle/{core,effect_commands}.asm,
 * pokeemerald src/battle_util.c / battle_script_commands.c.
 */

/**
 * Sleep duration in turns.
 * Gen 1: 1–7 (rand & 7, re-roll 0). Gen 2: 1–6 (re-roll 0 and 7). Gen 3: 2–5 ((Random() & 3) + 2;
 * the counter decrements before the check, so 1–4 turns asleep). Gen 4: 1–4. Gen 5+: 1–3.
 * The `useModernSleepTurns` battle feature gives 1–3 in any generation; off from Gen 5 on gives Gen 4's 1–4.
 * @param {{int:function(number):number}} rng
 * @param {number|object} [generation=3]
 */
export function rollSleepTurns(rng, generation = 3) {
  const gen = genNumber(generation);
  if (feature(generation, 'useModernSleepTurns')) return rng.int(3) + 1;
  if (gen === 1) {
    for (;;) { const t = rng.int(256) & 7; if (t) return t; }
  }
  if (gen === 2) {
    for (;;) { const t = rng.int(256) & 7; if (t && t !== 7) return t; }
  }
  if (gen === 3) return (rng.int(65536) & 3) + 2;
  return rng.int(4) + 1;
}

/** Confusion duration: 2–5 in every generation handled here. */
export function rollConfusionTurns(rng, generation = 3) {
  return genNumber(generation) <= 2 ? (rng.int(256) & 3) + 2 : (rng.int(65536) & 3) + 2;
}

/** Full paralysis: Gen 1/2 rand(256) < 63; Gen 3+ 1 in 4. */
export function rollFullParalysis(rng, generation = 3) {
  return genNumber(generation) <= 2 ? rng.int(256) < 63 : rng.int(4) === 0;
}

/** Confusion self-hit: 50% (Gen 1–6), 33% (Gen 7+; the `useModernConfusionSelfHit` battle feature). */
export function rollConfusionSelfHit(rng, generation = 3) {
  if (feature(generation, 'useModernConfusionSelfHit')) return rng.int(3) === 0;
  return genNumber(generation) <= 2 ? rng.int(256) >= 128 : rng.int(2) === 0;
}

/**
 * Thaw chance. Gen 1: never (only a Fire hit thaws). Gen 2: end of turn, rand(256) < 25.
 * Gen 3+: before moving, 1 in 5.
 * @returns {boolean}
 */
export function rollThaw(rng, generation = 3) {
  const gen = genNumber(generation);
  if (gen === 1) return false;
  if (gen === 2) return rng.int(256) < 25;
  return rng.int(5) === 0;
}

/** When the thaw roll happens: 'never' | 'endOfTurn' | 'beforeMove'. */
export function thawTiming(generation = 3) {
  const gen = genNumber(generation);
  return gen === 1 ? 'never' : gen === 2 ? 'endOfTurn' : 'beforeMove';
}

/**
 * Residual damage from poison, burn or toxic.
 * Poison/burn: 1/16 (Gen 1), 1/8 (Gen 2–6; burn 1/16 with the `useModernBurnDamage` battle feature, Gen 7+).
 * Toxic: n/16 (n = turn counter).
 * Minimum 1 (Toxic: max(1, maxHP/16) × n, as all three decomps compute it).
 * @param {'POISON'|'BURN'|'TOXIC'} kind
 * @param {number} maxHp
 * @param {number|object} [generation=3]
 * @param {number} [toxicCounter=1]
 */
export function residualDamage(kind, maxHp, generation = 3, toxicCounter = 1) {
  const gen = genNumber(generation);
  const k = normalizeKey(kind);
  let dmg;
  if (k === 'TOXIC') return Math.max(1, idiv(maxHp, 16)) * toxicCounter;
  else if (gen === 1 || (k === 'BURN' && feature(generation, 'useModernBurnDamage'))) dmg = idiv(maxHp, 16);
  else dmg = idiv(maxHp, 8);
  return Math.max(1, dmg);
}

const TYPE_IMMUNITY = {
  BURN: [['FIRE', 1]],
  FREEZE: [['ICE', 1]],
  POISON: [['POISON', 1], ['STEEL', 2]],
  TOXIC: [['POISON', 1], ['STEEL', 2]],
  PARALYZE: [['ELECTRIC', 6]],
};

/**
 * Whether the defender's types block a status.
 * The Gen 1 bug (the `faithfulBugsGen1` battle feature) also blocks a secondary effect when the
 * defender shares the move's type (Body Slam cannot paralyze Normal types, Ember cannot burn Fire
 * types …) — pass `moveType` for secondary effects.
 * @param {'BURN'|'FREEZE'|'POISON'|'TOXIC'|'PARALYZE'|'SLEEP'} status
 * @param {string[]} types
 * @param {number|object} [generation=3]
 * @param {{moveType?: string}} [opts]
 */
export function isStatusImmuneByType(status, types, generation = 3, opts = {}) {
  const gen = genNumber(generation);
  const t = (types ?? []).map(normalizeKey);
  if (feature(generation, 'faithfulBugsGen1') && opts.moveType && t.includes(normalizeKey(opts.moveType))) return true;
  return (TYPE_IMMUNITY[normalizeKey(status)] ?? []).some(([type, from]) => gen >= from && t.includes(type));
}
