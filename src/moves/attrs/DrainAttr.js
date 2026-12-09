import MoveAttr from './MoveAttr.js';
import { genNumber, abilityIs } from '../../mechanics/util.js';

/**
 * Heals the user by `fraction` of the damage dealt to this target (minimum 1).
 * Gen 3+: against a Liquid Ooze target (`liquidOoze`, Absorb-type moves only, not Dream Eater;
 * pokeemerald BattleScript_AbsorbLiquidOoze) the user loses that HP instead: "It sucked up the
 * liquid ooze!".
 */
export default class DrainAttr extends MoveAttr {
  static key = 'DrainAttr';

  /** @param {number} [fraction] @param {{liquidOoze?: boolean}} [opts] */
  constructor(fraction = 1 / 2, opts = {}) {
    super(opts);
    this.fraction = fraction;
    this.liquidOoze = opts.liquidOoze ?? true;
  }

  /** Heals by the HP the Substitute lost (pokeemerald gHpDealt). */
  get blockedBySubstitute() { return false; }

  canApply(p) {
    return p.damage > 0 && !p.user.fainted;
  }

  apply(p) {
    const amount = Math.max(1, Math.floor(p.damage * this.fraction));
    if (this.liquidOoze && genNumber(p.ctx.generation) >= 3 && abilityIs(p.target, 'LIQUID_OOZE')) {
      p.ctx.damage(p.user, amount, { cause: 'liquidOoze', source: p.target });
      p.ctx.message('suckedUpOoze');
      return true;
    }
    p.ctx.heal(p.user, amount, { cause: 'drain', source: p.target });
    return true;
  }
}
