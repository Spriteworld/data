import AbAttr from '../AbAttr.js';

/**
 * Marker: the ability's effect lives in a formula or a move attr, not in a hook (Huge Power in
 * the damage formula, Compound Eyes in accuracy, Swift Swim in turn order, Sticky Hold in the
 * item-moving attrs …). `where` names the place so the coverage test and readers can find it.
 */
export class FormulaAbAttr extends AbAttr {
  static key = 'FormulaAbAttr';
  static showAbility = false;

  /**
   * @param {string} where - e.g. 'mechanics/damage/gen3.js'
   * @param {object} [opts] - AbAttr opts (`since`, `until`)
   */
  constructor(where, opts = {}) {
    super(opts);
    this.where = where;
  }
}

/** Marker: the ability does nothing in battle in this generation (Stench, Illuminate, Pickup …). */
export class NoBattleEffectAbAttr extends AbAttr {
  static key = 'NoBattleEffectAbAttr';
  static showAbility = false;

  /**
   * @param {string} [note] - What it does outside battle, if anything
   * @param {object} [opts] - AbAttr opts (`since`, `until`)
   */
  constructor(note = '', opts = {}) {
    super(opts);
    this.note = note;
  }
}
