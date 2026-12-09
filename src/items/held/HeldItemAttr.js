/**
 * @typedef {'leftovers'|'ppRestore'|'endTurn'|'moveEnd'|'afterMove'|'afterDamage'|'preventFaint'|'switchIn'} HeldItemHook
 *
 * @typedef {object} HeldItemAttrParams
 * @property {import('../../mechanics/context.js').BattleContextPort} ctx
 * @property {import('../../mechanics/context.js').BattlerView} holder - The battler holding the item
 * @property {HeldItemHook} hook                      - Set by applyHeldItem
 * @property {import('./heldItems.js').HeldItemDef} item - Set by applyHeldItem
 * @property {boolean} [moveTurn]   - endTurn: Gen 3 ENDTURN_ITEMS2 (true) / ITEMS1 (false); HP, pinch and PP items need false
 * @property {import('../../mechanics/context.js').BattlerView} [target] - afterDamage: the battler the holder's move hit
 * @property {import('../../moves/moveDefs.js').MoveDef} [move] - afterDamage / afterMove: the holder's move
 * @property {number}  [damage]     - afterDamage: HP the move took from the target; preventFaint: the hit about to land
 * @property {boolean} [behindSubstitute] - afterDamage: the hit struck a Substitute
 * @property {boolean} [battleStart] - switchIn: the battle's opening send-out
 * @property {{key:string, params:object}} [hungOn] - preventFaint, out: the text to print after the hit
 */

/**
 * Base class for held-item attributes (v2), shaped like AbAttr v2. One attr is one behaviour of
 * a hold effect; getHeldItem attaches the hold effect's list as `def.attrs`. Attrs read battlers
 * through ctx `BattlerView`s and change state only through `ctx` (an item used up goes through
 * `ctx.consumeItem`).
 */
export default class HeldItemAttr {
  static key = 'HeldItemAttr';

  /** Hook(s) used when the constructor is not given one. */
  static defaultTrigger = [];

  /** @param {{trigger?: HeldItemHook|HeldItemHook[]}} [opts] */
  constructor(opts = {}) {
    const t = opts.trigger ?? this.constructor.defaultTrigger;
    /** @type {Set<HeldItemHook>} */
    this.triggers = new Set(Array.isArray(t) ? t : [t]);
  }

  /** @param {HeldItemHook} hook */
  runsOn(hook) {
    return this.triggers.has(hook);
  }

  /** @param {HeldItemAttrParams} p @returns {boolean} */
  canApply(p) {
    return true;
  }

  /** @param {HeldItemAttrParams} p @returns {boolean} true if it did something */
  apply(p) {
    return false;
  }
}
