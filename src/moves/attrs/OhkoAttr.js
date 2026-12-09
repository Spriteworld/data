import MoveAttr from './MoveAttr.js';
import { genNumber, abilityIs } from '../../mechanics/util.js';

/**
 * One-hit KO (Guillotine, Horn Drill, Fissure, Sheer Cold).
 * accuracy: Gen 1 fails when the target is faster; Gen 2+ fails when the target's level is higher,
 * and accuracy is 30 + (user level − target level), ignoring stages. Sturdy blocks it (Gen 3+).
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
      p.accuracy = Math.min(100, 30 + (user.level - target.level));
      p.ignoreAccuracyStages = true;
      return true;
    }
    p.fixedDamage = target.hp;
    p.ohko = true;
    return true;
  }
}
