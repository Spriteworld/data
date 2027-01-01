import MoveAttr from './MoveAttr.js';
import StatusEffectAttr from './StatusEffectAttr.js';
import StatStageChangeAttr from './StatStageChangeAttr.js';
import ConfuseAttr from './ConfuseAttr.js';
import FlinchAttr from './FlinchAttr.js';
import { STATUS } from '../../status.js';
import { VOLATILE } from '../../volatile.js';
import { SIDE_CONDITION } from '../../sideConditions.js';
import { genNumber } from '../../mechanics/util.js';
import { SECRET_POWER_EFFECT, terrainKey } from './powerAttrs.js';
import { emptyStockpile } from './statusMoveAttrs.js';

// ─── Requirements ───────────────────────────────────────────────────────────

/**
 * Fails the move against a target unless `test(p)` holds (`accuracy` trigger, before the hit
 * roll): Dream Eater needs a sleeping target, Snore a sleeping user, Spit Up a stockpile …
 */
export class RequireAttr extends MoveAttr {
  static key = 'RequireAttr';
  static defaultTrigger = 'accuracy';

  /**
   * @param {function(object): boolean} test
   * @param {string} [name] - For debugging / coverage reports
   * @param {{failMessage?: string}} [opts] - message key instead of "But it failed!"
   */
  constructor(test, name = 'require', opts = {}) {
    super(opts);
    this.test = test;
    this.name = name;
    this.failMessage = opts.failMessage ?? null;
  }

  canApply(p) { return !this.test(p); }

  apply(p) {
    p.fail = true;
    if (this.failMessage) p.failMessage = this.failMessage;
    return true;
  }
}

/**
 * Dream Eater: the target must be asleep (and, in Gen 3, have no Substitute), or it "wasn't
 * affected" (pokeemerald BattleScript_DreamEaterNoEffect). Gen 2 misses a Substitute instead
 * (see moves/substitute.js).
 */
export const targetAsleep = new RequireAttr(
  p => p.target.status === STATUS.SLEEP && !(genNumber(p.ctx.generation) >= 3 && p.target.hasTag(VOLATILE.SUBSTITUTE)),
  'targetAsleep',
  { failMessage: 'wasntAffected' },
);

/** Snore: the user must be asleep. */
export const userAsleep = new RequireAttr(p => p.user.status === STATUS.SLEEP, 'userAsleep');

// ─── Fixed or set damage ────────────────────────────────────────────────────

/** Endeavor: damage = target HP − user HP; fails when that is not positive. */
export class EndeavorAttr extends MoveAttr {
  static key = 'EndeavorAttr';
  static defaultTrigger = ['accuracy', 'damage'];

  apply(p) {
    const diff = p.target.hp - p.user.hp;
    if (p.trigger === 'accuracy') {
      if (diff <= 0) p.fail = true;
      return diff <= 0;
    }
    p.fixedDamage = Math.max(0, diff);
    return true;
  }
}

/**
 * Spit Up (Gen 3, pokeemerald Cmd_stockpiletobasedamage): base damage × stockpile count, no
 * random factor and no critical hit; fails with nothing stockpiled. The stockpile then empties.
 * From Gen 4 its power is 100 × count and it can crit; from Gen 5 the damage is random as usual.
 */
export class SpitUpAttr extends MoveAttr {
  static key = 'SpitUpAttr';
  static defaultTrigger = ['accuracy', 'power', 'afterMove'];

  apply(p) {
    const count = p.user.getTag(VOLATILE.STOCKPILE)?.count ?? 0;
    if (p.trigger === 'accuracy') {
      if (count === 0) {
        p.fail = true;
        p.failMessage = 'stockpileEmpty';
      }
      return count === 0;
    }
    if (p.trigger === 'power') {
      const gen = genNumber(p.ctx.generation);
      p.noRandom = gen <= 4;
      if (gen >= 4) {
        p.power = 100 * count;
        return true;
      }
      p.dmgMultiplier = (p.dmgMultiplier ?? 1) * count;
      p.noCrit = true;
      return true;
    }
    if (count > 0) emptyStockpile(p.ctx, p.user);
    return true;
  }
}

// ─── Crash damage ───────────────────────────────────────────────────────────

/**
 * Jump Kick / Hi Jump Kick crash on a miss (`miss` trigger; the engine also runs it when the
 * target protected itself, and in Gens 1 and 4+ when it was immune):
 * - Gen 5+: half the user's max HP.
 * - Gen 4: as Gen 3, but at most half the target's max HP (which is the amount when it was immune).
 * - Gen 3: half the damage the move would have dealt (`p.estimateDamage()`), minimum 1.
 * - Gen 2: 1/8 of that damage.
 * - Gen 1: 1 HP.
 */
export class CrashOnMissAttr extends MoveAttr {
  static key = 'CrashOnMissAttr';
  static defaultTrigger = 'miss';

  canApply(p) { return !p.user.fainted; }

  apply(p) {
    const gen = genNumber(p.ctx.generation);
    let amount = 1;
    if (gen >= 5) amount = Math.max(1, Math.floor(p.user.maxHp / 2));
    else if (gen === 4) {
      const most = Math.floor(p.target.maxHp / 2);
      amount = Math.max(1, Math.min(most, Math.floor((p.estimateDamage?.() || p.target.maxHp) / 2)));
    } else if (gen >= 2) {
      const est = p.estimateDamage?.() ?? 0;
      amount = Math.max(1, Math.floor(est / (gen === 2 ? 8 : 2)));
    }
    p.ctx.message('crashed', { pokemon: p.user });
    p.ctx.damage(p.user, amount, { cause: 'crash' });
    return true;
  }
}

// ─── After the hit ──────────────────────────────────────────────────────────

/** Pay Day: scatters level × 5 coins (Gen 3+) or level × 2 (Gen 1/2) once per hit. */
export class PayDayAttr extends MoveAttr {
  static key = 'PayDayAttr';

  apply(p) {
    const per = genNumber(p.ctx.generation) >= 3 ? 5 : 2;
    p.ctx.scatterCoins(p.user.level * per);
    return true;
  }
}

/** Hazards Rapid Spin clears besides Spikes, and the generation each starts in (each has its own text). */
const SPIN_HAZARDS = [[SIDE_CONDITION.TOXIC_SPIKES, 4], [SIDE_CONDITION.STEALTH_ROCK, 4], [SIDE_CONDITION.STICKY_WEB, 6]];

/**
 * Rapid Spin: after a hit, frees the user from binding moves and Leech Seed and blows Spikes
 * off its side (pokeemerald Cmd_rapidspinfree); Toxic Spikes and Stealth Rock too from Gen 4,
 * Sticky Web from Gen 6. Gen 8+ also raises the user's Speed.
 */
export class RapidSpinAttr extends MoveAttr {
  static key = 'RapidSpinAttr';

  /** @param {{speed?: boolean}} [opts] - false: Mortal Spin, which never raises Speed */
  constructor({ speed = true, ...opts } = {}) {
    super(opts);
    this.speed = speed;
  }

  /** MOVE_EFFECT_RAPIDSPIN | MOVE_EFFECT_AFFECTS_USER. */
  get blockedBySubstitute() { return false; }

  canApply(p) { return !p.user.fainted; }

  apply(p) {
    const { ctx, user } = p;
    let did = false;
    if (user.hasTag(VOLATILE.BOUND)) {
      const bind = user.getTag(VOLATILE.BOUND);
      ctx.removeTag(user, VOLATILE.BOUND, { silent: true });
      // `move` is a move id: the engine prints its name.
      ctx.message('spunFreeBind', { pokemon: user, target: ctx.battler?.(bind.sourceIndex) ?? user, move: bind.moveId });
      did = true;
    }
    if (user.hasTag(VOLATILE.SEEDED)) {
      ctx.removeTag(user, VOLATILE.SEEDED, { silent: true });
      ctx.message('spunFreeSeed', { pokemon: user });
      did = true;
    }
    if (ctx.removeSideCondition(user.side, SIDE_CONDITION.SPIKES, { silent: true })) {
      ctx.message('spunFreeSpikes', { pokemon: user });
      did = true;
    }
    const gen = genNumber(ctx.generation);
    for (const [hazard, since] of SPIN_HAZARDS) {
      if (gen >= since && ctx.removeSideCondition(user.side, hazard)) did = true;
    }
    if (gen >= 8 && this.speed) {
      const { speed } = ctx.changeStatStages(user, { speed: 1 }, { source: user, self: true, fromSecondary: true });
      did = did || speed !== 0;
    }
    return did;
  }
}

/** Secret Power: the secondary effect depends on the battle terrain (`ctx.terrain`). */
export class SecretPowerAttr extends MoveAttr {
  static key = 'SecretPowerAttr';

  constructor(opts = {}) {
    super({ secondary: true, ...opts });
    this.effects = {
      SLEEP: new StatusEffectAttr(STATUS.SLEEP, { secondary: true }),
      PARALYSIS: new StatusEffectAttr(STATUS.PARALYZE, { secondary: true }),
      CONFUSION: new ConfuseAttr({ secondary: true }),
      FLINCH: new FlinchAttr({ secondary: true }),
      ACCURACY_DOWN: new StatStageChangeAttr({ accuracy: -1 }, { secondary: true }),
      DEFENSE_DOWN: new StatStageChangeAttr({ defense: -1 }, { secondary: true }),
      ATTACK_DOWN: new StatStageChangeAttr({ attack: -1 }, { secondary: true }),
      SPEED_DOWN: new StatStageChangeAttr({ speed: -1 }, { secondary: true }),
    };
  }

  /** The attr for the current terrain. */
  effectFor(ctx) {
    return this.effects[SECRET_POWER_EFFECT[terrainKey(ctx.terrain)]];
  }

  canApply(p) { return this.effectFor(p.ctx).canApply(p); }

  apply(p) { return this.effectFor(p.ctx).apply(p); }
}
