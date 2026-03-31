import Move from '../Move.js';
import { POISON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class ShellSideArm extends Move {
  constructor() {
    super({
      id: 801,
      name: 'shell side arm',
      type: POISON,
      category: SPECIAL,
      power: 90,
      accuracy: 100,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful raging fury. Locks the user into the move.',
    });
  }
}
