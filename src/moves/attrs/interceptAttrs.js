import MoveAttr from './MoveAttr.js';
import { VOLATILE } from '../../volatile.js';

// ─── Moves that wait for another battler's move: Magic Coat, Snatch ─────────
// The attr only sets the user's tag. The engine does the rest when the next eligible move is
// used (pokeemerald Cmd_attackcanceler): it bounces a MAGIC_COAT-flagged move back at its user,
// or steals a SNATCH-flagged move. Follow Me (RefreshTagAttr + VOLATILE.FOLLOW_ME) redirects
// single-target moves in the engine's targeting. All three tags last until the end of the turn.

/**
 * Magic Coat / Snatch (pokeemerald Cmd_trysetmagiccoat, Cmd_trysetsnatch): fails when the user
 * is the last to move this turn, since there is nothing left to wait for.
 */
export class InterceptAttr extends MoveAttr {
  static key = 'InterceptAttr';

  /** @param {string} tag - VOLATILE.MAGIC_COAT | VOLATILE.SNATCH @param {string} messageKey */
  constructor(tag, messageKey, opts = {}) {
    super({ selfTarget: true, ...opts });
    this.tag = tag;
    this.messageKey = messageKey;
  }

  canApply(p) { return !p.lastToMove; }

  apply({ ctx, user, move }) {
    ctx.addTag(user, this.tag, {}, { silent: true });
    ctx.message(this.messageKey, { pokemon: user, move: move.id });
    return true;
  }
}

export const magicCoat = () => new InterceptAttr(VOLATILE.MAGIC_COAT, 'shroudedItself');
export const snatch = () => new InterceptAttr(VOLATILE.SNATCH, 'waitsForTarget');
