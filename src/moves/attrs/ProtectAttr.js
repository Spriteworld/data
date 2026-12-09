import MoveAttr from './MoveAttr.js';
import { VOLATILE } from '../../volatile.js';
import { genNumber } from '../../mechanics/util.js';

/** Internal tag holding the consecutive Protect/Detect/Endure count. */
export const PROTECT_STREAK = 'PROTECT_STREAK';

/**
 * Protect / Detect (tag PROTECTED) and Endure (ENDURING) for the rest of the turn.
 * Fails when the user moves last, or is already protected this turn (a boss with more than one
 * action a turn). Consecutive uses succeed with chance 1, 1/2, 1/4, 1/8
 * (pokeemerald sProtectSuccessRates, capped at 1/8; Gen 2 also halves, out of 255).
 * Label `protect`. The engine clears the streak when the user uses any other move.
 */
export default class ProtectAttr extends MoveAttr {
  static key = 'ProtectAttr';

  /** @param {string} [tag=VOLATILE.PROTECTED] */
  constructor(tag = VOLATILE.PROTECTED, opts = {}) {
    super({ selfTarget: true, ...opts });
    this.tag = tag;
  }

  apply(p) {
    const { ctx, user } = p;
    const streak = user.getTag(PROTECT_STREAK)?.count ?? 0;
    let ok = !p.lastToMove && !user.hasTag(this.tag);
    if (ok && streak > 0) {
      const n = Math.min(streak, 3);
      ok = genNumber(ctx.generation) <= 2
        ? ctx.rng.int(256, 'protect') < Math.floor(255 / 2 ** n)
        : ctx.rng.int(65536, 'protect') <= Math.floor(65535 / 2 ** n);
    }
    if (!ok) {
      ctx.updateTag(user, PROTECT_STREAK, null);
      return false;
    }
    ctx.addTag(user, this.tag, {});
    ctx.updateTag(user, PROTECT_STREAK, { count: streak + 1 });
    return true;
  }
}
