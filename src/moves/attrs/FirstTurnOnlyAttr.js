import MoveAttr from './MoveAttr.js';

/**
 * Fake Out: works on the battle's first turn, and on the first turn the user can choose a move after it comes in
 * (pokeemerald gDisableStructs.isFirstTurn: a switch takes a turn itself, so a count of turns out is already 1 by then).
 */
export default class FirstTurnOnlyAttr extends MoveAttr {
  static key = 'FirstTurnOnlyAttr';
  static defaultTrigger = 'accuracy';

  apply(p) {
    if (!p.user.firstTurnOut) p.fail = true;
    return true;
  }
}
