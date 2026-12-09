import MoveAttr from './MoveAttr.js';
import { genNumber } from '../../mechanics/util.js';

/**
 * Damage that skips the formula (type immunity still applies).
 * - `{amount}`: Sonic Boom 20, Dragon Rage 40
 * - `'level'`: Seismic Toss / Night Shade
 * - `'halfHp'`: Super Fang (half the target's current HP, minimum 1)
 * - `'psywave'`: Gen 3+ level × (10r + 50) / 100 with r = Random() % 11; Gen 1/2 a random
 *   1 … 1.5 × level − 1 (re-roll 0). Label `psywave`.
 */
export default class FixedDamageAttr extends MoveAttr {
  static key = 'FixedDamageAttr';
  static defaultTrigger = 'damage';

  /** @param {number|'level'|'halfHp'|'psywave'} mode */
  constructor(mode, opts = {}) {
    super(opts);
    this.mode = mode;
  }

  apply(p) {
    const { ctx, user, target } = p;
    if (typeof this.mode === 'number') p.fixedDamage = this.mode;
    else if (this.mode === 'level') p.fixedDamage = user.level;
    else if (this.mode === 'halfHp') p.fixedDamage = Math.max(1, Math.floor(target.hp / 2));
    else if (this.mode === 'psywave') {
      if (genNumber(ctx.generation) >= 3) {
        p.fixedDamage = Math.max(1, Math.floor(user.level * (ctx.rng.int(11, 'psywave') * 10 + 50) / 100));
      } else {
        const max = Math.max(1, Math.floor(user.level * 3 / 2));
        let d = 0;
        for (let i = 0; i < 64 && d === 0; i++) d = ctx.rng.int(max, 'psywave');
        p.fixedDamage = Math.max(1, d);
      }
    }
    return true;
  }
}
