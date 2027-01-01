import { genNumber } from '../mechanics/util.js';
import { canonicalEffect } from './attrs/effectAttrs.js';
import { MOVE_FLAG, hasFlag } from './flags.js';

// ─── Moves a Substitute stops before they run ───────────────────────────────
// pokeemerald battle_scripts_1.s: these effect scripts `jumpifstatus2 BS_TARGET, STATUS2_SUBSTITUTE`
// after attackstring / ppreduce and before the accuracy check. Damaging moves hit the Substitute
// instead (the engine handles that); their target-side secondary effects are blocked by
// `MoveAttr.blockedBySubstitute`. Ghost Curse, Pain Split, Memento and Dream Eater check the
// Substitute inside their own attrs.

/** Gen 3 status effects that fail ("But it failed!") against a Substitute. */
const FAIL_EFFECTS = new Set([
  'SLEEP', 'TOXIC', 'CONFUSE', 'POISON', 'PARALYZE', 'WILL_O_WISP', 'MIMIC', 'LEECH_SEED', 'LOCK_ON',
  'SKETCH', 'MEAN_LOOK', 'NIGHTMARE', 'TRICK', 'YAWN', 'TEETER_DANCE',
]);

/** The later status moves a Substitute stops (sound moves and those that name it as going through are left out). */
const MODERN_FAIL_EFFECTS = new Set([
  'CAPTIVATE', 'VENOM_DRENCH', 'TOXIC_THREAD', 'TAR_SHOT', 'STRENGTH_SAP', 'PSYCHO_SHIFT', 'PURIFY', 'HEAL_PULSE',
  'FLORAL_HEALING', 'TELEKINESIS', 'EMBARGO', 'GASTRO_ACID', 'WORRY_SEED', 'SIMPLE_BEAM', 'ENTRAINMENT', 'SOAK',
  'MAGIC_POWDER', 'TRICK_OR_TREAT', 'FORESTS_CURSE', 'OCTOLOCK', 'ELECTRIFY', 'CORROSIVE_GAS', 'TOPSY_TURVY',
]);

/** Gen 3 effects that miss against a Substitute (BattleScript_MakeMoveMissed). */
const MISS_EFFECTS = new Set(['SWAGGER', 'FLATTER']);

/** Gen 2 draining moves miss a Substitute (pokecrystal BattleCommand_CheckHit .DrainSub). */
const GEN2_DRAIN_EFFECTS = new Set(['ABSORB', 'DREAM_EATER']);

/** Stat-lowering status moves (Growl, Screech, Feather Dance…): BattleScript_FailedFromAtkString. */
const STAT_DOWN = /^(ATTACK|DEFENSE|SPEED|SPECIAL_ATTACK|SPECIAL_DEFENSE|ACCURACY|EVASION)_DOWN(_2)?$/;

/**
 * Gen 1 status moves a Substitute stops (pokered CheckTargetSubstitute callers): poison
 * ("It didn't affect X!"), confusion ("But it failed!") and stat drops (a miss). Sleep,
 * paralysis and Leech Seed go through; so do draining moves (the check for them in
 * MoveHitTest never works).
 */
const GEN1_BLOCK = { POISON: 'unaffected', TOXIC: 'unaffected', CONFUSE: 'fail' };

/**
 * Whether a move goes straight through a Substitute: sound moves and those flagged
 * IGNORE_SUBSTITUTE, from Gen 6.
 * @param {{flags?: string[]}} def - MoveDef
 * @param {number|object} [generation=3]
 */
export function passesSubstitute(def, generation = 3) {
  return genNumber(generation) >= 6 && (hasFlag(def, MOVE_FLAG.SOUND) || hasFlag(def, MOVE_FLAG.IGNORE_SUBSTITUTE));
}

/**
 * What a target's Substitute does to a move before it runs.
 *
 * @param {{id:number, effect:string|null, category?:string}} def - MoveDef
 * @param {number|object} [generation=3]
 * @returns {null|'fail'|'miss'|'unaffected'} null = the move goes ahead
 */
export function substituteBlock(def, generation = 3) {
  const gen = genNumber(generation);
  const effect = canonicalEffect(def);
  if (gen === 1) {
    if (def.category !== 'STATUS') return null;
    if (STAT_DOWN.test(effect ?? '')) return 'miss';
    return GEN1_BLOCK[effect] ?? null;
  }
  if (passesSubstitute(def, gen)) return null;
  if (gen <= 2 && GEN2_DRAIN_EFFECTS.has(effect)) return 'miss';
  if (def.category !== 'STATUS') return null;
  if (MISS_EFFECTS.has(effect)) return 'miss';
  if (FAIL_EFFECTS.has(effect) || MODERN_FAIL_EFFECTS.has(effect) || STAT_DOWN.test(effect ?? '')) return 'fail';
  return null;
}

