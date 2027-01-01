import MoveAttr from './MoveAttr.js';
import { genNumber, abilityIs, normalizeKey } from '../../mechanics/util.js';

const SHEER_COLD = 329;
const isIce = mon => mon.types.some(t => normalizeKey(t) === 'ICE');

/**
 * One-hit KO (Guillotine, Horn Drill, Fissure, Sheer Cold).
 * accuracy: Gen 1 fails when the target is faster; Gen 2+ fails when the target's level is higher,
 * and accuracy is 30 + (user level − target level), ignoring stages. Sturdy blocks it (Gen 3+).
 * Gen 7+ Sheer Cold: no effect on Ice types, and 20 instead of 30 when the user is not one.
 * damage: the target's current HP (ctx message `ohko`).
 */
export default class OhkoAttr extends MoveAttr {
  static key = 'OhkoAttr';
  static defaultTrigger = ['accuracy', 'damage'];

  apply(p) {
    const { ctx, user, target } = p;
    const gen = genNumber(ctx.generation);
    if (p.trigger === 'accuracy') {
      if (abilityIs(target, 'STURDY')) {
        p.fail = true;
        p.failMessage = 'sturdy';
        return true;
      }
      if (gen === 1) {
        if (target.stats.speed > user.stats.speed) p.fail = true;
        return true;
      }
      if (target.level > user.level) {
        p.fail = true;
        return true;
      }
      let base = 30;
      if (gen >= 7 && p.move.id === SHEER_COLD) {
        if (isIce(target)) {
          p.fail = true;
          p.failMessage = 'doesntAffect';
          return true;
        }
        if (!isIce(user)) base = 20;
      }
      p.accuracy = Math.min(100, base + (user.level - target.level));
      p.ignoreAccuracyStages = true;
      return true;
    }
    p.fixedDamage = target.hp;
    p.ohko = true;
    return true;
  }
}
