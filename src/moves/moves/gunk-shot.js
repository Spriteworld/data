import Move from '../Move.js';
import { POISON } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class GunkShot extends Move {
  constructor({ accuracy = 80 } = {}) {
    super({
      id: 441,
      name: 'gunk shot',
      type: POISON,
      category: PHYSICAL,
      power: 120,
      accuracy: accuracy,
      pp: 5,
      gen: 4,
      description: 'Attacks with a powerful force using musical notes.',
    });
  }
}
