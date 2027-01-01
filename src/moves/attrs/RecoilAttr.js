import MoveAttr from './MoveAttr.js';
import { abilityIs } from '../../mechanics/util.js';

const STRUGGLE_ID = 165;

/**
 * Recoil: the user loses `fraction` of the damage it dealt (minimum 1), after the move.
 * `ofMaxHp`: a share of the user's max HP instead (Struggle from Gen 4), which Magic Guard doesn't stop.
 * Rock Head blocks it, except for Struggle.
 */
export default class RecoilAttr extends MoveAttr {
  static key = 'RecoilAttr';
  static defaultTrigger = 'afterMove';

  /** @param {number} fraction @param {{ofMaxHp?: boolean}} [opts] */
  constructor(fraction = 1 / 4, opts = {}) {
    super(opts);
    this.fraction = fraction;
    this.ofMaxHp = !!opts.ofMaxHp;
  }

  canApply(p) {
    if (!(p.totalDamage > 0) || p.user.fainted) return false;
    return p.move.id === STRUGGLE_ID || !abilityIs(p.user, 'ROCK_HEAD');
  }

  apply(p) {
    const from = this.ofMaxHp ? p.user.maxHp : p.totalDamage;
    p.ctx.damage(p.user, Math.max(1, Math.floor(from * this.fraction)), { cause: 'recoil', ...(this.ofMaxHp ? { cost: true } : {}) });
    return true;
  }
}
