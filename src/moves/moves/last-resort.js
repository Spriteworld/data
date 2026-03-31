import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class LastResort extends Move {
  constructor({ power = 140 } = {}) {
    super({
      id: 387,
      name: 'last resort',
      type: NORMAL,
      category: PHYSICAL,
      power: power,
      accuracy: 100,
      pp: 5,
      gen: 4,
      description: 'Spins a powerful body to attack the foe from above.',
    });
  }
}
