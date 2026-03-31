import Move from '../Move.js';
import { facade } from '../overrides/index.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Facade extends Move {
  constructor() {
    super({
      id: 263,
      name: 'facade',
      type: NORMAL,
      category: PHYSICAL,
      power: 70,
      accuracy: 100,
      pp: 20,
      gen: 3,
      description: 'The user\'s power is doubled if it is burned, poisoned, or paralyzed.',
    });
    this.onAttack = facade().bind(this);
  }
}
