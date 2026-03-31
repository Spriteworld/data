import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class CircleThrow extends Move {
  constructor() {
    super({
      id: 509,
      name: 'circle throw',
      type: FIGHTING,
      category: PHYSICAL,
      power: 60,
      accuracy: 90,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful thousand waves. Prevents escape.',
    });
  }
}
