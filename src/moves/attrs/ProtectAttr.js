import MoveAttr from './MoveAttr.js';
import { VOLATILE } from '../../volatile.js';
import { genNumber } from '../../mechanics/util.js';

/** Internal tag holding the consecutive Protect/Detect/Endure count. */
export const PROTECT_STREAK = 'PROTECT_STREAK';

/**
 * Whether a Protect after `streak` successful ones in a row works.
 * - Gen 2: 1/2ⁿ out of 255; Gens 3–4: 1/2, 1/4, then 1/8 (sProtectSuccessRates).
 * - Gen 5: 1/2ⁿ down to 1/128, then never (pokebw2 sProtectFailChance).
 * - Gen 6+: 1/3ⁿ, down to 1/729 (Showdown's `stall` counter).
 */
function streakHolds(rng, gen, streak) {
  if (gen >= 6) return rng.int(3 ** Math.min(streak, 6), 'protect') === 0;
  if (gen === 5) return streak <= 7 && rng.int(2 ** streak, 'protect') === 0;
  const n = Math.min(streak, 3);
  return gen <= 2
    ? rng.int(256, 'protect') < Math.floor(255 / 2 ** n)
    : rng.int(65536, 'protect') <= Math.floor(65535 / 2 ** n);
}

/**
 * Protect / Detect (tag PROTECTED) and Endure (ENDURING) for the rest of the turn.
 * Fails when the user moves last, or is already protected this turn (a boss with more than one
 * action a turn). Consecutive uses get less and less likely to work (streakHolds; label `protect`). The engine clears the streak when the user uses any other move.
 */
export default class ProtectAttr extends MoveAttr {
  static key = 'ProtectAttr';

  /** @param {string} [tag=VOLATILE.PROTECTED] */
  constructor(tag = VOLATILE.PROTECTED, opts = {}) {
    super({ selfTarget: true, ...opts });
    this.tag = tag;
    this.state = opts.state ?? {};
  }

  apply(p) {
    const { ctx, user } = p;
    const streak = user.getTag(PROTECT_STREAK)?.count ?? 0;
    let ok = !p.lastToMove && !user.hasTag(this.tag);
    if (ok && streak > 0) ok = streakHolds(ctx.rng, genNumber(ctx.generation), streak);
    if (!ok) {
      ctx.updateTag(user, PROTECT_STREAK, null);
      return false;
    }
    ctx.addTag(user, this.tag, { ...this.state });
    ctx.updateTag(user, PROTECT_STREAK, { count: streak + 1 });
    return true;
  }
}
