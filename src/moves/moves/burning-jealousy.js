import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class BurningJealousy extends Move {
  constructor() {
    super({
      id: 807,
      name: 'burning jealousy',
      type: FIRE,
      category: SPECIAL,
      power: 70,
      accuracy: 100,
      pp: 5,
      gen: 8,
      description: 'Attacks with a powerful barb barrage. Doubles power on poisoned foes.',
    });
  }
}
