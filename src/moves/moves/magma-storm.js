import Move from '../Move.js';
import { trap } from '../effects/index.js';
import { FIRE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class MagmaStorm extends Move {
  constructor({ power = 100, accuracy = 75 } = {}) {
    super({
      id: 463,
      name: 'magma storm',
      type: FIRE,
      category: SPECIAL,
      power: power,
      accuracy: accuracy,
      pp: 5,
      gen: 4,
      description: 'Attacks with a powerful dragon-type tackle.',
    });
    this.onEffect = trap();
  }
}
