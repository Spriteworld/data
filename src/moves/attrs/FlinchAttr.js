import MoveAttr from './MoveAttr.js';
import { VOLATILE } from '../../volatile.js';

/** Makes the target flinch (it loses its move this turn if it has not moved yet). */
export default class FlinchAttr extends MoveAttr {
  static key = 'FlinchAttr';

  canApply(p) {
    return !!p.target && !p.target.fainted && p.target !== p.user;
  }

  apply(p) {
    p.ctx.addTag(p.target, VOLATILE.FLINCHED, {}, { silent: true });
    return true;
  }
}
