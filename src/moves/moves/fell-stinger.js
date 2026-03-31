import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class FellStinger extends Move {
  constructor({ power = 50 } = {}) {
    super({
      id: 565,
      name: 'fell stinger',
      type: BUG,
      category: PHYSICAL,
      power: power,
      accuracy: 100,
      pp: 25,
      gen: 6,
      description: 'Attacks with a powerful forest\'s curse. Adds Grass type to the foe.',
    });
  }
}
