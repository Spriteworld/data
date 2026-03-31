import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Assurance extends Move {
  constructor({ power = 60 } = {}) {
    super({
      id: 372,
      name: 'assurance',
      type: DARK,
      category: PHYSICAL,
      power: power,
      accuracy: 100,
      pp: 10,
      gen: 4,
      description: 'Inflicts double damage on a foe that has already been hit that turn.',
    });
  }
}
