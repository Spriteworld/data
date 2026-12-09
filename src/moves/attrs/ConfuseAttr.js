import MoveAttr from './MoveAttr.js';
import { VOLATILE } from '../../volatile.js';
import { rollConfusionTurns } from '../../mechanics/status.js';
import { labelled } from './util.js';

/** Confuses the target (or user) for the generation's 2–5 turns (label `confusionTurns`). */
export default class ConfuseAttr extends MoveAttr {
  static key = 'ConfuseAttr';

  canApply(p) {
    const mon = this.subject(p);
    return !!mon && !mon.fainted;
  }

  apply(p) {
    const { ctx } = p;
    const mon = this.subject(p);
    const turns = rollConfusionTurns(labelled(ctx.rng, 'confusionTurns'), ctx.generation);
    const added = ctx.addTag(mon, VOLATILE.CONFUSED, { turns }, { source: p.user, announceFailure: !this.secondary });
    return added || !this.secondary;
  }
}
