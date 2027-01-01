import AbAttr from '../AbAttr.js';
import { abilityIs } from '../../mechanics/util.js';
import { VOLATILE } from '../../volatile.js';
import { STATUS } from '../../status.js';
import { MOVE_FLAG, hasFlag } from '../../moves/flags.js';

/**
 * Shared `afterHit` conditions (pokeemerald ABILITYEFFECT_ON_DAMAGE, run at move end after each
 * hit): the move had an effect, it damaged the holder this hit (`p.damage > 0`; a hit into a
 * Substitute doesn't count), the attacker still has HP and the move makes contact.
 */
function contactHit(p) {
  return p.user !== p.holder && p.damage > 0 && !p.behindSubstitute && !p.user.fainted && hasFlag(p.move, MOVE_FLAG.CONTACT);
}

/** The activation roll (label `contactAbility`): `percent` in 100 when set (Gen 4+), else 1 in `outOf`. */
function contactRoll(p, percent, outOf) {
  return percent ? p.ctx.rng.int(100, 'contactAbility') < percent : p.ctx.rng.int(outOf, 'contactAbility') === 0;
}

// ─── Status on contact ──────────────────────────────────────────────────────

/**
 * Static / Poison Point / Flame Body: 1 in 3 (`Random() % 3 == 0`, label `contactAbility`; 30% from
 * Gen 4) to give the attacker a status. The status is secondary and ability-caused: Shield Dust and Safeguard
 * don't stop it, an immunity ability stops it silently. The popup shows only when the status lands
 * (`trySetStatus`'s `showAbility`).
 */
export class ContactStatusAbAttr extends AbAttr {
  static key = 'ContactStatusAbAttr';
  static defaultTrigger = 'afterHit';
  static showAbility = false;

  /**
   * @param {string} status - STATUS value
   * @param {{percent?: number}} [opts] - `percent` (Gen 4+: 30) replaces the 1-in-3 roll with a d100
   */
  constructor(status, opts = {}) {
    super(opts);
    this.status = status;
    this.percent = opts.percent ?? null;
  }

  canApply(p) {
    return contactHit(p) && contactRoll(p, this.percent, 3);
  }

  apply(p) {
    return p.ctx.trySetStatus(p.user, this.status, {
      source: p.holder, byAbility: true, sourceAbility: p.ability.id, fromSecondary: true, showAbility: true,
    });
  }
}

/** Move id of Struggle (Color Change ignores it). */
const STRUGGLE = 165;

/** Effect Spore's roll (`Random() & 3` until non-zero): 1 sleep, 2 poison, 3 paralysis. */
const SPORE_STATUS = [null, STATUS.SLEEP, STATUS.POISON, STATUS.PARALYZE];

/**
 * Effect Spore: 1 in 10 (label `contactAbility`), then sleep / poison / paralysis at 1/3 each
 * (label `effectSpore`, rerolled on 0), as an ability-caused secondary status. From Gen 4: 30 in 100,
 * then `int(3)` (0 sleep, 1 poison, 2 paralysis).
 */
export class EffectSporeAbAttr extends AbAttr {
  static key = 'EffectSporeAbAttr';
  static defaultTrigger = 'afterHit';
  static showAbility = false;

  /** @param {{percent?: number}} [opts] - `percent` (Gen 4+: 30): a d100 roll, then the status 1 in 3 */
  constructor(opts = {}) {
    super(opts);
    this.percent = opts.percent ?? null;
  }

  canApply(p) {
    return contactHit(p) && contactRoll(p, this.percent, 10);
  }

  apply(p) {
    let r;
    if (this.percent) r = p.ctx.rng.int(3, 'effectSpore') + 1;
    else do r = p.ctx.rng.int(4, 'effectSpore'); while (r === 0);
    return p.ctx.trySetStatus(p.user, SPORE_STATUS[r], {
      source: p.holder, byAbility: true, sourceAbility: p.ability.id, fromSecondary: true, showAbility: true,
    });
  }
}

// ─── Damage / infatuation / type ────────────────────────────────────────────

/**
 * Rough Skin / Iron Barbs: the attacker loses maxHP/16 (min 1; maxHP/8 from Gen 4):
 * "{holder}'s ROUGH SKIN hurt {attacker}!".
 */
export class RoughSkinAbAttr extends AbAttr {
  static key = 'RoughSkinAbAttr';
  static defaultTrigger = 'afterHit';

  /** @param {{divisor?: number}} [opts] - max HP divisor: 16 (Gen 3), 8 (Gen 4+, Iron Barbs) */
  constructor(opts = {}) {
    super(opts);
    this.divisor = opts.divisor ?? 16;
  }

  canApply(p) {
    return contactHit(p);
  }

  apply(p) {
    const { ctx, holder, user } = p;
    ctx.damage(user, Math.max(1, Math.floor(user.maxHp / this.divisor)), { cause: 'ability', source: holder, silent: true });
    ctx.message('roughSkinHurt', { pokemon: holder, ability: p.ability.id, target: user });
    return true;
  }
}

/**
 * Cute Charm: 1 in 3 (label `contactAbility`, rolled after the holder-alive check) to infatuate
 * an attacker of the opposite gender (neither genderless) that isn't Oblivious or already in
 * love: "{holder}'s CUTE CHARM infatuated {attacker}!". Not blocked by Safeguard.
 */
export class CuteCharmAbAttr extends AbAttr {
  static key = 'CuteCharmAbAttr';
  static defaultTrigger = 'afterHit';

  /** @param {{percent?: number}} [opts] - `percent` (Gen 4+: 30) replaces the 1-in-3 roll */
  constructor(opts = {}) {
    super(opts);
    this.percent = opts.percent ?? null;
  }

  canApply(p) {
    const { holder, user } = p;
    return contactHit(p) && !holder.fainted && contactRoll(p, this.percent, 3)
      && !abilityIs(user, 'OBLIVIOUS') && !user.hasTag(VOLATILE.INFATUATED)
      && user.gender !== 'GENDERLESS' && holder.gender !== 'GENDERLESS' && user.gender !== holder.gender;
  }

  apply(p) {
    const { ctx, holder, user } = p;
    ctx.addTag(user, VOLATILE.INFATUATED, { sourceIndex: holder.index }, { source: holder, silent: true, byAbility: true });
    ctx.message('cuteCharmInfatuated', { pokemon: holder, ability: p.ability.id, target: user });
    return true;
  }
}

/**
 * Color Change: a damaging move (not Struggle) that hurt the holder this hit turns it into the
 * move's type, unless it already has that type: "{holder}'s COLOR CHANGE made it the {type}
 * type!". No contact needed.
 */
export class ColorChangeAbAttr extends AbAttr {
  static key = 'ColorChangeAbAttr';
  static defaultTrigger = 'afterHit';

  canApply(p) {
    const type = p.moveType ?? p.move.type;
    return p.user !== p.holder && p.damage > 0 && !p.behindSubstitute && !p.holder.fainted
      && p.move.id !== STRUGGLE && (p.move.power ?? 0) > 0 && !p.holder.types.includes(type) && !p.holder.teraType;
  }

  apply(p) {
    const type = p.moveType ?? p.move.type;
    p.ctx.setTypes(p.holder, [type], { silent: true });
    p.ctx.message('colorChange', { pokemon: p.holder, ability: p.ability.id, type });
    return true;
  }
}
