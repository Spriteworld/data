import MoveAttr from './MoveAttr.js';

/** Fake Out: fails unless this is the user's first turn on the field. */
export default class FirstTurnOnlyAttr extends MoveAttr {
  static key = 'FirstTurnOnlyAttr';
  static defaultTrigger = 'accuracy';

  apply(p) {
    if (p.user.turnsOnField > 0) p.fail = true;
    return true;
  }
}
