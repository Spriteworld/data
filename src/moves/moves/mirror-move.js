import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';
import { mirrorMoveAttack } from '../overrides/index.js';

export default class MirrorMove extends Move {
  constructor() {
    super({
      id: 119,
      name: 'mirror move',
      type: FLYING,
      category: STATUS,
      pp: 20,
      gen: 1,
      description: 'Counters by using the exact move the foe used last.',
    });
    this.onAttack = mirrorMoveAttack();
  }
}
