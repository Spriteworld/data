import { rollEffectChance } from '../../mechanics/effectChance.js';
import { genNumber, abilityIs } from '../../mechanics/util.js';

/**
 * @typedef {'call'|'charge'|'use'|'accuracy'|'hits'|'power'|'damage'|'hit'|'miss'|'afterMove'} MoveAttrTrigger
 *
 * @typedef {object} MoveAttrParams
 * @property {import('../../mechanics/context.js').BattleContextPort} ctx
 * @property {MoveAttrTrigger} trigger - Set by applyMoveAttrs
 * @property {import('../../mechanics/context.js').BattlerView} user
 * @property {import('../../mechanics/context.js').BattlerView} [target]
 * @property {import('../moveDefs.js').MoveDef} move
 * @property {number} [damage]        - hit: damage dealt to this target by this hit (0 for status moves)
 * @property {number} [hitCount]      - hits: out
 * @property {number} [accuracy]      - accuracy: in/out (percent, null = never misses)
 * @property {boolean} [fail]         - accuracy / use / call: out (move fails against this target)
 * @property {string} [failMessage]   - accuracy: out (message key instead of "But it failed!")
 * @property {boolean} [accuracyEachHit] - hits: out (roll accuracy again before every hit after the first)
 * @property {object} [state]         - Scratch object shared by every trigger of one move use
 * @property {number} [power]         - power: in/out (base power for this target and hit)
 * @property {string} [moveType]      - power: in/out (Hidden Power, Weather Ball)
 * @property {number} [dmgMultiplier] - power: out (×N after the formula; folded into power in Gen 1/2)
 * @property {number} [hitIndex]      - power / damage / hit: 0-based hit number
 * @property {boolean} [noRandom]     - power: out (no random factor)
 * @property {boolean} [noCrit]       - power: out (can't be a critical hit)
 * @property {boolean} [leaveOneHp]   - power: out (False Swipe: target keeps at least 1 HP)
 * @property {boolean} [skipDamage]   - power: out (the attr handled this hit itself)
 * @property {function(): number} [estimateDamage] - miss: damage the move would have dealt (crash damage)
 * @property {number} [fixedDamage]   - damage: out (replaces the damage formula)
 * @property {number} [callMove]      - call: out (the move to use instead: Metronome, Mirror Move, Sleep Talk …)
 * @property {boolean} [charging]     - charge: out (this turn was the charge turn; stop the move)
 * @property {boolean} [handled]      - use: out (the attr did the move's work against this target; skip the rest)
 * @property {function(): number} [typelessDamage] - use: base damage without crit, STAB, type or random (Future Sight)
 * @property {number} [totalDamage]   - afterMove: damage dealt over all targets and hits
 * @property {boolean} [anyHit]       - afterMove: at least one target was hit
 * @property {boolean} [targetFainted]- afterMove: a target fainted
 * @property {boolean} [lastToMove]   - hit: the user is the last battler to act this turn (Protect)
 */

/**
 * Base class for move attributes (v2). One attr is one behaviour of a move; a move has a list.
 * Attrs read battlers through ctx `BattlerView`s and change state only through `ctx`.
 *
 * - `trigger` says when the engine runs the attr (see docs/BattleRules.md "Move attrs").
 * - `selfTarget` attrs act on the user instead of the target.
 * - `secondary` attrs roll the move's `effectChance` first (label `effectChance`; ×2 for a Serene
 *   Grace user in Gen 3+).
 */
export default class MoveAttr {
  static key = 'MoveAttr';

  /** Trigger(s) used when the constructor is not given one. */
  static defaultTrigger = 'hit';

  /** @param {{selfTarget?: boolean, secondary?: boolean, trigger?: MoveAttrTrigger|MoveAttrTrigger[]}} [opts] */
  constructor(opts = {}) {
    this.selfTarget = opts.selfTarget ?? false;
    this.secondary = opts.secondary ?? false;
    /** Chance of this attr alone; null = the move's `effectChance`, rolled once for all its attrs. */
    this.chance = opts.chance ?? null;
    const t = opts.trigger ?? this.constructor.defaultTrigger;
    /** @type {Set<MoveAttrTrigger>} */
    this.triggers = new Set(Array.isArray(t) ? t : [t]);
  }

  /** @param {MoveAttrTrigger} trigger */
  runsOn(trigger) {
    return this.triggers.has(trigger);
  }

  /**
   * Whether a Substitute on the target stops this attr's `hit` effect (pokeemerald Cmd_seteffect
   * skips every effect not flagged MOVE_EFFECT_AFFECTS_USER). Attrs that act on the user, or
   * that only read the damage dealt (Drain), override it to false.
   */
  get blockedBySubstitute() {
    return !this.selfTarget;
  }

  /** The battler this attr acts on. */
  subject(p) {
    return this.selfTarget ? p.user : p.target;
  }

  /** @param {MoveAttrParams} p @returns {boolean} */
  canApply(p) {
    return true;
  }

  /** @param {MoveAttrParams} p @returns {boolean} true if it did something */
  apply(p) {
    return false;
  }

  /** Secondary chance roll for this attr. */
  rollChance(p) {
    if (!this.secondary) return true;
    // Sheer Force drops every secondary effect (its ×1.3 power is in mechanics/abilityDamage.js).
    if (abilityIs(p.user, 'SHEER_FORCE')) return false;
    // Serene Grace doubles the chance (pokeemerald Cmd_seteffectwithchance).
    const serene = abilityIs(p.user, 'SERENE_GRACE') && genNumber(p.ctx.generation) >= 3;
    // Water + Fire Pledge: the rainbow does the same.
    const rainbow = !serene && !!p.ctx.sideCondition?.(p.user.side, 'RAINBOW');
    return rollEffectChance((this.chance ?? p.move.effectChance) * (serene || rainbow ? 2 : 1), p.ctx.rng, p.ctx.rules ?? p.ctx.generation);
  }
}
