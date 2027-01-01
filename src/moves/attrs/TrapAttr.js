import MoveAttr from './MoveAttr.js';
import { VOLATILE } from '../../volatile.js';
import { genNumber } from '../../mechanics/util.js';

/**
 * Wrap / Bind / Fire Spin / Clamp / Whirlpool / Sand Tomb.
 * - Gen 2+: BOUND `{ turns }`, counted down at the end of each turn before the damage, so the
 *   target is hurt `turns − 1` times. Gens 2–4 store 3–6 (2–5 times; pokecrystal
 *   BattleCommand_TrapTarget, pokeemerald MOVE_EFFECT_WRAP); Gen 5+: 5 or 6. Label `bindTurns`.
 * - Gen 1 (pokered TrappingEffect): the user gets BINDING `{ left, damage, moveId, targetIndex }`
 *   and repeats the move for `left` more turns (1–4: 2 and 3 total attacks 3/8 each, 4 and 5
 *   1/8 each; label `bindTurns`, rolled as `r & 3`, rerolled when ≥ 2). Each repeat deals
 *   `damage` again with no PP or accuracy check, and the foe can't move meanwhile (the engine).
 *   A hit into a Substitute stores the full damage (`p.substituteDamage`), not what the
 *   Substitute absorbed. The user may still switch or run; its target's send-out ends the lock.
 *   The effect runs before the hit test, so the target's Hyper Beam recharge ends even on a
 *   miss (ClearHyperBeam); a miss ends the lock.
 */
export default class TrapAttr extends MoveAttr {
  static key = 'TrapAttr';
  static defaultTrigger = ['hit', 'miss'];

  /** Gen 1 TrappingEffect never checks for a Substitute; Gen 2+ is blocked in canApply. */
  get blockedBySubstitute() {
    return false;
  }

  canApply(p) {
    if (genNumber(p.ctx.generation) === 1) return !p.user.hasTag(VOLATILE.BINDING);
    return p.trigger !== 'miss' && !p.behindSubstitute && p.damage > 0 && !p.target.fainted && !p.target.hasTag(VOLATILE.BOUND);
  }

  apply(p) {
    const { ctx, user, target, move } = p;
    if (genNumber(ctx.generation) === 1) {
      ctx.removeTag(target, VOLATILE.RECHARGING, { silent: true });
      if (p.trigger === 'miss' || !(p.damage > 0)) return false;
      let r = ctx.rng.int(4, 'bindTurns');
      if (r >= 2) r = ctx.rng.int(4, 'bindTurns');
      // pokered AttackSubstitute leaves wDamage at the full damage, so the repeats keep it.
      const damage = p.behindSubstitute ? (p.substituteDamage ?? p.damage) : p.damage;
      ctx.addTag(user, VOLATILE.BINDING, { left: r + 1, damage, moveId: move.id, targetIndex: target.index }, { silent: true });
      return true;
    }
    const gen = genNumber(ctx.generation);
    const turns = gen >= 5 ? ctx.rng.int(2, 'bindTurns') + 5 : ctx.rng.int(4, 'bindTurns') + 3;
    ctx.addTag(target, VOLATILE.BOUND, { turns, moveId: move.id, sourceIndex: user.index }, { source: user, moveId: move.id });
    return true;
  }
}
