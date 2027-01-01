import MoveAttr from './MoveAttr.js';
import { VOLATILE } from '../../volatile.js';
import { genNumber } from '../../mechanics/util.js';
import { isPhysicalMove } from '../../mechanics/moveKind.js';
import { getMoveDef } from '../moveDefs.js';

// ─── Reactive moves ─────────────────────────────────────────────────────────
// Counter, Mirror Coat, Bide, Rage and Uproar. The attrs start the effect; the engine records
// the damage they react to and runs the later turns. Tag states:
//   BIDE {turns, damage, targetIndex} (on the user)   RAGE {} (on the user)
//   UPROAR {turns} (on the user)
// Damage records the engine keeps for these attrs (BattlerView):
//   `turnDamage`: {physical, physicalBy, special, specialBy}: the last physical / special move
//   hit this battler took this turn and who dealt it (pokeemerald gProtectStructs physicalDmg …).
//   `ctx.lastMoveDamage`: the last damage any move dealt in the battle (pokered wDamage, Gen 1).

const COUNTER = 68;

/**
 * Counter (kind 'physical') and Mirror Coat (kind 'special'): twice the damage the user took
 * this turn from the last foe's move of that kind. Fails (accuracy trigger) when there is none.
 * - Gen 3: pokeemerald counterdamagecalculator: the foe that dealt it must still have HP.
 * - Gen 2: pokecrystal BattleCommand_Counter: also the foe's last move must be a damaging
 *   move of that kind and not Counter.
 * - Gen 1: pokered HandleCounterMove: the foe's last move must be a damaging Normal or Fighting
 *   move other than Counter; the damage is the last damage any move dealt in the battle, and
 *   Counter ignores type immunity.
 */
export class CounterAttr extends MoveAttr {
  static key = 'CounterAttr';

  /** @param {'physical'|'special'} [kind] */
  constructor(kind = 'physical', opts = {}) {
    super({ trigger: ['accuracy', 'damage'], ...opts });
    this.kind = kind;
  }

  /** Damage to return, or 0 when the move fails. */
  counterDamage({ ctx, user, target }) {
    const gen = genNumber(ctx.generation);
    if (gen === 1) {
      const last = target.lastMoveId != null && target.lastMoveId !== COUNTER ? getMoveDef(target.lastMoveId, 1) : null;
      if (!last?.power || (last.type !== 'NORMAL' && last.type !== 'FIGHTING')) return 0;
      return ctx.lastMoveDamage ?? 0;
    }
    const record = user.turnDamage ?? {};
    const amount = record[this.kind] ?? 0;
    const source = ctx.battler(record[`${this.kind}By`]);
    if (!amount || !source || source.fainted || source.side === user.side) return 0;
    if (gen === 2) {
      // Of the same kind the engine recorded the damage under (the physicalSpecialSplit feature decides both).
      const rules = ctx.rules ?? ctx.generation;
      const last = target.lastMoveId != null && target.lastMoveId !== COUNTER ? getMoveDef(target.lastMoveId, rules) : null;
      if (!last?.power || isPhysicalMove(last.category, last.type, rules) !== (this.kind === 'physical')) return 0;
    }
    return amount;
  }

  apply(p) {
    if (p.trigger === 'accuracy') {
      p.state.counterDamage = this.counterDamage(p);
      if (!p.state.counterDamage) p.fail = true;
      if (genNumber(p.ctx.generation) === 1) p.ignoreImmunity = true;
      return true;
    }
    p.fixedDamage = Math.min(0xffff, p.state.counterDamage * 2);
    return true;
  }
}

/**
 * Bide, first turn: the user starts storing energy (charge trigger, so the move stops there).
 * The engine counts the next turns down, adds up the damage taken and unleashes twice that.
 * Gen 3: two more turns (pokeemerald setbide). Gen 1/2: 2–3 (label `bideTurns`).
 */
export class BideAttr extends MoveAttr {
  static key = 'BideAttr';
  static defaultTrigger = 'charge';

  apply(p) {
    const { ctx, user } = p;
    if (user.hasTag(VOLATILE.BIDE)) return false;
    const turns = genNumber(ctx.generation) >= 3 ? 2 : ctx.rng.int(2, 'bideTurns') + 2;
    ctx.addTag(user, VOLATILE.BIDE, { turns, damage: 0, targetIndex: null }, { silent: true });
    p.charging = true;
    return true;
  }
}

/**
 * Rage: the user keeps raging until it uses another move (the engine clears RAGE at the start
 * of the turn; pokeemerald TryClearRageStatuses, pokecrystal .reset_rage).
 * - Gen 1/3: each time a foe's damaging move hits it, its Attack rises.
 * - Gen 2 (pokecrystal BuildOpponentRage / RageDamage): each hit raises a counter instead
 *   (RAGE `{counter}`, max 255), and Rage does ×(counter + 1) damage (`p.rageMultiplier`).
 */
export class RageAttr extends MoveAttr {
  static key = 'RageAttr';
  static defaultTrigger = ['power', 'hit'];

  constructor(opts = {}) {
    super({ selfTarget: true, ...opts });
  }

  apply(p) {
    const { ctx, user } = p;
    if (p.trigger === 'power') {
      if (genNumber(ctx.generation) !== 2) return false;
      p.rageMultiplier = (user.getTag(VOLATILE.RAGE)?.counter ?? 0) + 1;
      return true;
    }
    if (user.hasTag(VOLATILE.RAGE)) return false;
    return ctx.addTag(user, VOLATILE.RAGE, { counter: 0 }, { silent: true });
  }
}

/**
 * Uproar: the user keeps attacking for 2–5 turns (label `uproarTurns`), 3–6 in Gen 4 and always 3 from Gen 5; no one on the field can
 * fall asleep and sleepers wake at the end of each turn (engine). pokeemerald MOVE_EFFECT_UPROAR.
 */
export class UproarAttr extends MoveAttr {
  static key = 'UproarAttr';

  constructor(opts = {}) {
    super({ selfTarget: true, ...opts });
  }

  apply({ ctx, user }) {
    if (user.hasTag(VOLATILE.UPROAR)) return false;
    const gen = genNumber(ctx.generation);
    const turns = gen >= 5 ? 3 : ctx.rng.int(4, 'uproarTurns') + (gen === 4 ? 3 : 2);
    ctx.addTag(user, VOLATILE.UPROAR, { turns }, { silent: true });
    ctx.message('causedUproar', { pokemon: user });
    return true;
  }
}
