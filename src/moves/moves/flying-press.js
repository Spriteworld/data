import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class FlyingPress extends Move {
  constructor({ power = 100 } = {}) {
    super({
      id: 560,
      name: 'flying press',
      type: FIGHTING,
      category: PHYSICAL,
      power: power,
      accuracy: 95,
      pp: 10,
      gen: 6,
      description: 'Attacks with a powerful phantom force. Vanishes then strikes.',
    });
  }
}
