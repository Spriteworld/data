import MoveAttr from './MoveAttr.js';

/** Self-Destruct / Explosion: the user faints after the move, hit or miss. */
export default class ExplodeAttr extends MoveAttr {
  static key = 'ExplodeAttr';
  static defaultTrigger = 'afterMove';

  canApply(p) {
    return !p.user.fainted;
  }

  apply(p) {
    p.ctx.damage(p.user, p.user.hp, { cause: 'explosion' });
    return true;
  }
}
