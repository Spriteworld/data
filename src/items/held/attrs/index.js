import { RestoreHpHeldAttr, LeftoversHeldAttr, RestorePpHeldAttr, ConfuseBerryHeldAttr, StatUpBerryHeldAttr,
  FocusEnergyBerryHeldAttr, RandomStatUpBerryHeldAttr } from './restoreAttrs.js';
import { CureStatusHeldAttr, CureConfusionHeldAttr, CureAttractHeldAttr, CureAllHeldAttr, RestoreStatsHeldAttr } from './cureAttrs.js';
import { KingsRockFlinchHeldAttr, ShellBellHeldAttr, FocusBandHeldAttr, ChoiceLockHeldAttr, DoublePrizeHeldAttr,
  BerserkGeneHeldAttr } from './battleAttrs.js';

export * from './restoreAttrs.js';
export * from './cureAttrs.js';
export * from './battleAttrs.js';

// ─── Hold effect → attrs ────────────────────────────────────────────────────
// Hold effects that only change a formula (type power items, Choice Band's ×1.5, Light Ball,
// Scope Lens, BrightPowder, Quick Claw, Macho Brace, Smoke Ball, Lucky Egg …) have no attrs:
// data's mechanics read `holdEffect` / `holdParam` directly. One attr list per effect is shared
// by every item with it (attrs are stateless).

/** @type {Object.<string, import('../HeldItemAttr.js').default[]>} */
const HOLD_EFFECT_ATTRS = {
  RESTORE_HP: [new RestoreHpHeldAttr()],
  LEFTOVERS: [new LeftoversHeldAttr()],
  RESTORE_PP: [new RestorePpHeldAttr()],
  CONFUSE_SPICY: [new ConfuseBerryHeldAttr('SPICY')],
  CONFUSE_DRY: [new ConfuseBerryHeldAttr('DRY')],
  CONFUSE_SWEET: [new ConfuseBerryHeldAttr('SWEET')],
  CONFUSE_BITTER: [new ConfuseBerryHeldAttr('BITTER')],
  CONFUSE_SOUR: [new ConfuseBerryHeldAttr('SOUR')],
  ATTACK_UP: [new StatUpBerryHeldAttr('attack')],
  DEFENSE_UP: [new StatUpBerryHeldAttr('defense')],
  SPEED_UP: [new StatUpBerryHeldAttr('speed')],
  SP_ATTACK_UP: [new StatUpBerryHeldAttr('spAttack')],
  SP_DEFENSE_UP: [new StatUpBerryHeldAttr('spDefense')],
  CRITICAL_UP: [new FocusEnergyBerryHeldAttr()],
  RANDOM_STAT_UP: [new RandomStatUpBerryHeldAttr()],
  CURE_PAR: [new CureStatusHeldAttr('PARALYZE')],
  CURE_SLP: [new CureStatusHeldAttr('SLEEP')],
  CURE_PSN: [new CureStatusHeldAttr('POISON')],
  CURE_BRN: [new CureStatusHeldAttr('BURN')],
  CURE_FRZ: [new CureStatusHeldAttr('FREEZE')],
  CURE_CONFUSION: [new CureConfusionHeldAttr()],
  CURE_ATTRACT: [new CureAttractHeldAttr()],
  CURE_STATUS: [new CureAllHeldAttr()],
  RESTORE_STATS: [new RestoreStatsHeldAttr()],
  FLINCH: [new KingsRockFlinchHeldAttr()],
  SHELL_BELL: [new ShellBellHeldAttr()],
  FOCUS_BAND: [new FocusBandHeldAttr()],
  CHOICE_BAND: [new ChoiceLockHeldAttr()],
  DOUBLE_PRIZE: [new DoublePrizeHeldAttr()],
  BERSERK_GENE: [new BerserkGeneHeldAttr()],
};

for (const list of Object.values(HOLD_EFFECT_ATTRS)) Object.freeze(list);
const NONE = Object.freeze([]);

/**
 * HeldItemAttr list for a hold effect (an empty list for formula-only effects).
 * @param {string} holdEffect - pokeemerald hold-effect key
 * @param {number|object} [generation] - Unused for now: the attrs read the generation from ctx
 */
// eslint-disable-next-line no-unused-vars
export function getHoldEffectAttrs(holdEffect, generation) {
  return HOLD_EFFECT_ATTRS[holdEffect] ?? NONE;
}
