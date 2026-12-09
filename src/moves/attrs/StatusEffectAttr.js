import MoveAttr from './MoveAttr.js';
import { STATUS } from '../../status.js';
import { rollSleepTurns } from '../../mechanics/status.js';
import { labelled } from './util.js';

/**
 * Inflicts a non-volatile status on the target (or the user with `selfTarget`).
 * Several statuses = pick one at random (Tri Attack, label `triAttack`).
 * Sleep rolls its duration with the generation's rule (label `sleepTurns`).
 * A primary status move (Thunder Wave …) asks ctx to announce a failure ("is already paralyzed!").
 */
export default class StatusEffectAttr extends MoveAttr {
  static key = 'StatusEffectAttr';

  /**
   * @param {string|string[]} status - data STATUS value(s)
   * @param {{selfTarget?: boolean, secondary?: boolean}} [opts]
   */
  constructor(status, opts = {}) {
    super(opts);
    this.statuses = Array.isArray(status) ? status : [status];
  }

  canApply(p) {
    const mon = this.subject(p);
    return !!mon && !mon.fainted;
  }

  apply(p) {
    const { ctx, user, move } = p;
    const mon = this.subject(p);
    const status = this.statuses.length === 1
      ? this.statuses[0]
      : this.statuses[ctx.rng.int(this.statuses.length, 'triAttack')];
    const opts = { source: user, fromSecondary: this.secondary, moveType: move.type, announceFailure: !this.secondary };
    if (status === STATUS.SLEEP) opts.turns = rollSleepTurns(labelled(ctx.rng, 'sleepTurns'), ctx.rules ?? ctx.generation);
    const set = ctx.trySetStatus(mon, status, opts);
    return set || !this.secondary;
  }
}
