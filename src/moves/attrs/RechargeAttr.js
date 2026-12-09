import MoveAttr from './MoveAttr.js';
import { VOLATILE } from '../../volatile.js';
import { genNumber } from '../../mechanics/util.js';

/**
 * Hyper Beam: the user must recharge next turn if the move hit.
 * Gen 1: no recharge when the target fainted.
 */
export default class RechargeAttr extends MoveAttr {
  static key = 'RechargeAttr';
  static defaultTrigger = 'afterMove';

  canApply(p) {
    if (!p.anyHit || p.user.fainted) return false;
    return !(genNumber(p.ctx.generation) === 1 && p.targetFainted);
  }

  apply(p) {
    p.ctx.addTag(p.user, VOLATILE.RECHARGING, {}, { silent: true });
    return true;
  }
}
