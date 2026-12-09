import MoveAttr from './MoveAttr.js';

/**
 * Changes stat stages. `changes` uses ctx stage keys: attack, defense, spAttack, spDefense, speed,
 * accuracy, evasion. ctx announces the result ("rose!", "won't go higher!"), so a primary stat move
 * always counts as handled.
 */
export default class StatStageChangeAttr extends MoveAttr {
  static key = 'StatStageChangeAttr';

  /**
   * @param {Object.<string, number>} changes
   * @param {{selfTarget?: boolean, secondary?: boolean, trigger?: string}} [opts]
   */
  constructor(changes, opts = {}) {
    super(opts);
    this.changes = Object.freeze({ ...changes });
  }

  canApply(p) {
    const mon = this.subject(p);
    return !!mon && !mon.fainted;
  }

  apply(p) {
    const mon = this.subject(p);
    const applied = p.ctx.changeStatStages(mon, this.changes, { source: p.user, self: this.selfTarget, fromSecondary: this.secondary });
    return !this.secondary || Object.values(applied).some(v => v !== 0);
  }
}
