import MoveAttr from './MoveAttr.js';
import { VOLATILE } from '../../volatile.js';
import { genNumber } from '../../mechanics/util.js';
import { rollConfusionTurns } from '../../mechanics/status.js';
import { labelled } from './util.js';

/**
 * Thrash / Petal Dance / Outrage: the user is locked into the move for 2–3 turns (Gen 1: 3–4),
 * then becomes confused from fatigue. Label `rampageTurns`. The engine forces the locked move
 * while RAMPAGE is set and drops the tag if the move is interrupted.
 */
export default class RampageAttr extends MoveAttr {
  static key = 'RampageAttr';
  static defaultTrigger = 'afterMove';

  constructor(opts = {}) {
    super({ selfTarget: true, ...opts });
  }

  canApply(p) {
    return !p.user.fainted;
  }

  apply(p) {
    const { ctx, user, move } = p;
    const tag = user.getTag(VOLATILE.RAMPAGE);
    if (!tag) {
      const total = ctx.rng.int(2, 'rampageTurns') + (genNumber(ctx.generation) === 1 ? 3 : 2);
      ctx.addTag(user, VOLATILE.RAMPAGE, { turns: total - 1, moveId: move.id }, { silent: true });
      return true;
    }
    if (tag.turns > 1) {
      ctx.updateTag(user, VOLATILE.RAMPAGE, { ...tag, turns: tag.turns - 1 });
      return true;
    }
    ctx.removeTag(user, VOLATILE.RAMPAGE, { silent: true });
    const turns = rollConfusionTurns(labelled(ctx.rng, 'confusionTurns'), ctx.generation);
    if (ctx.addTag(user, VOLATILE.CONFUSED, { turns }, { silent: true })) ctx.message('fatigueConfusion', { pokemon: user });
    return true;
  }
}
