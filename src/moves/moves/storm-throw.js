import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class StormThrow extends Move {
  constructor({ power = 60 } = {}) {
    super({
      id: 480,
      name: 'storm throw',
      type: FIGHTING,
      category: PHYSICAL,
      power: power,
      accuracy: 100,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful storm throw. Always lands a critical hit.',
    });
  }
}
