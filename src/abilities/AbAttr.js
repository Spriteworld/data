import { feature } from '../mechanics/features.js';

/**
 * @typedef {'switchIn'|'pendingSwitchIn'|'formCheck'|'moveBlock'|'statusMoveBlock'|'absorb'|'preExplode'
 *   |'preStatus'|'afterStatus'|'preTag'|'preStatDrop'|'afterStatDrop'|'afterHit'|'afterAttack'|'afterFlinch'
 *   |'cureCheck'|'endTurn'|'switchOut'|'beforeMove'} AbilityHook
 *
 * @typedef {object} AbAttrParams
 * @property {import('../mechanics/context.js').BattleContextPort} ctx
 * @property {AbilityHook} hook                  - Set by applyAbAttrs
 * @property {import('../mechanics/context.js').BattlerView} holder - The battler whose ability this is
 * @property {import('./abilityDefs.js').AbilityDef} ability - Set by applyAbAttrs
 * @property {boolean} [battleStart]             - switchIn: the battle's opening send-out
 * @property {number} [pass]                     - pendingSwitchIn: 0 Intimidate, 1 Trace
 * @property {import('../mechanics/context.js').BattlerView} [user]   - moveBlock / statusMoveBlock / absorb / preExplode / afterHit: the move's user
 * @property {import('../moves/moveDefs.js').MoveDef} [move]
 * @property {string} [moveType]                 - absorb / afterHit: the move's type this use
 * @property {'beforeSubstitute'|'afterSubstitute'|'afterStatRaise'|'afterAccuracy'} [stage] - statusMoveBlock: which check point
 * @property {string} [status]                   - preStatus / afterStatus: data STATUS value
 * @property {string} [tag]                      - preTag: VOLATILE key
 * @property {string} [stat]                     - preStatDrop: stat key
 * @property {import('../mechanics/context.js').BattlerView} [source] - preStatus / afterStatus / preTag / preStatDrop / afterStatDrop: who caused it
 * @property {boolean} [announce]                - preStatus / preTag: the effect was primary or certain (print why it was blocked)
 * @property {boolean} [secondary]               - preStatus / preTag / preStatDrop: a damaging move's secondary effect
 * @property {boolean} [certain]                 - preStatDrop: cannot be blocked by abilities (self-inflicted, Curse)
 * @property {boolean} [messageShown]            - preStatDrop: in/out, the block text already printed this move
 * @property {boolean} [byAbility]               - preStatus / preTag: another battler's ability caused it (Synchronize, Static …)
 * @property {string} [sourceAbility]            - with byAbility: that ability's key
 * @property {number} [damage]                   - afterHit / afterAttack: HP the hit took
 * @property {boolean} [behindSubstitute]        - afterHit / afterAttack: the hit struck a Substitute
 * @property {boolean} [crit]                    - afterHit: the hit was a critical hit (Anger Point)
 * @property {boolean} [physical]                - afterHit: the hit used the physical side (Weak Armor)
 * @property {import('../mechanics/context.js').BattlerView} [target] - afterAttack: the battler the holder's move hit
 * @property {Object.<string, number>} [stats]   - afterStatDrop: the stages that changed (negative = lowered)
 * @property {boolean} [blocked]                 - out: the hook's action was stopped
 */

/**
 * Base class for ability attributes (v2), shaped like MoveAttr v2. One attr is one behaviour of
 * an ability; an ability has a list. Attrs read battlers through ctx `BattlerView`s and change
 * state only through `ctx`.
 *
 * - `triggers` says which hooks run the attr (see docs/BattleRules.md "Abilities").
 * - `showAbility` (default true) makes applyAbAttrs call `ctx.showAbility(holder)` before
 *   `apply` (the engine emits `ability:show`, PokeRogue's ability bar).
 * - `since` / `until` (generation numbers, both inclusive) keep a behaviour to the generations that
 *   had it, read against the `abilityGen` battle feature, not the battle's generation: Lightning
 *   Rod's absorb is `{ since: 5 }`. An attr out of range does nothing (`appliesIn`); applyAbAttrs,
 *   abilityRunsOn and abilityBlocks skip it.
 */
export default class AbAttr {
  static key = 'AbAttr';

  /** Hook(s) used when the constructor is not given one. */
  static defaultTrigger = [];

  /** Whether applying shows the ability by default. */
  static showAbility = true;

  /** @param {{trigger?: AbilityHook|AbilityHook[], showAbility?: boolean, since?: number, until?: number}} [opts] */
  constructor(opts = {}) {
    const t = opts.trigger ?? this.constructor.defaultTrigger;
    /** @type {Set<AbilityHook>} */
    this.triggers = new Set(Array.isArray(t) ? t : [t]);
    this.showAbility = opts.showAbility ?? this.constructor.showAbility;
    /** First generation with this behaviour, or null (always had it). */
    this.since = opts.since ?? null;
    /** Last generation with this behaviour, or null (still has it). */
    this.until = opts.until ?? null;
  }

  /** @param {AbilityHook} hook */
  runsOn(hook) {
    return this.triggers.has(hook);
  }

  /**
   * Whether this behaviour exists under the rules: `since <= abilityGen <= until`.
   * @param {number|object} [generation=3] - A number, GEN_N or withFeatures object
   */
  appliesIn(generation = 3) {
    if (this.since === null && this.until === null) return true;
    const g = feature(generation, 'abilityGen');
    return (this.since === null || g >= this.since) && (this.until === null || g <= this.until);
  }

  /** @param {AbAttrParams} p @returns {boolean} */
  canApply(p) {
    return true;
  }

  /** @param {AbAttrParams} p @returns {boolean} true if it did something */
  apply(p) {
    return false;
  }
}
