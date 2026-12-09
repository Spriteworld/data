import MoveAttr from './MoveAttr.js';
import { feature } from '../../mechanics/features.js';
import { abilityIs } from '../../mechanics/util.js';

/**
 * Sets the hit count.
 * `'2-5'`: Gen 1–4 (pokeemerald: `Random() & 3`, 0–1 → 2–3, else `(Random() & 3) + 2`), giving
 * 2 and 3 hits 3/8 each and 4 and 5 hits 1/8 each; with the useModernMultiHitOdds battle feature
 * (Gen 5+) 35/35/15/15. Label `multiHit`.
 * A number gives a fixed count (Double Kick, Twineedle).
 * Skill Link (Gen 4 ability): a 2–5 move always hits five times, with no roll.
 */
export default class MultiHitAttr extends MoveAttr {
  static key = 'MultiHitAttr';
  static defaultTrigger = 'hits';

  /** @param {'2-5'|number} hits */
  constructor(hits = '2-5', opts = {}) {
    super(opts);
    this.hits = hits;
  }

  apply(p) {
    if (typeof this.hits === 'number') {
      p.hitCount = this.hits;
      return true;
    }
    if (abilityIs(p.user, 'SKILL_LINK')) {
      p.hitCount = 5;
      return true;
    }
    const rng = p.ctx.rng;
    if (!feature(p.ctx.rules ?? p.ctx.generation, 'useModernMultiHitOdds')) {
      const first = rng.int(4, 'multiHit');
      p.hitCount = first < 2 ? first + 2 : rng.int(4, 'multiHit') + 2;
    } else {
      const roll = rng.int(20, 'multiHit');
      p.hitCount = roll < 7 ? 2 : roll < 14 ? 3 : roll < 17 ? 4 : 5;
    }
    return true;
  }
}
