import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class LeafStorm extends Move {
  constructor({ power = 130 } = {}) {
    super({
      id: 437,
      name: 'leaf storm',
      type: GRASS,
      category: SPECIAL,
      power: power,
      accuracy: 90,
      pp: 5,
      gen: 4,
      description: 'Attacks with a powerful explosion of ice-cold energy.',
    });
  }
}
