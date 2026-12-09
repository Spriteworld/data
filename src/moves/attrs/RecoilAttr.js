import MoveAttr from './MoveAttr.js';
import { abilityIs } from '../../mechanics/util.js';

const STRUGGLE_ID = 165;

/**
 * Recoil: the user loses `fraction` of the damage it dealt (minimum 1), after the move.
 * Rock Head blocks it, except for Struggle.
 */
export default class RecoilAttr extends MoveAttr {
  static key = 'RecoilAttr';
  static defaultTrigger = 'afterMove';

  /** @param {number} fraction */
  constructor(fraction = 1 / 4, opts = {}) {
    super(opts);
    this.fraction = fraction;
  }

  canApply(p) {
    if (!(p.totalDamage > 0) || p.user.fainted) return false;
    return p.move.id === STRUGGLE_ID || !abilityIs(p.user, 'ROCK_HEAD');
  }

  apply(p) {
    p.ctx.damage(p.user, Math.max(1, Math.floor(p.totalDamage * this.fraction)), { cause: 'recoil' });
    return true;
  }
}
