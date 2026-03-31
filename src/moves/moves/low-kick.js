import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class LowKick extends Move {
  constructor({ power = null, accuracy = 100 } = {}) {
    super({
      id: 67,
      name: 'low kick',
      type: FIGHTING,
      category: PHYSICAL,
      accuracy: accuracy,
      pp: 20,
      gen: 1,
      description: 'A kick that topples the foe. Heavier targets take more damage.',
    });
  }
}
