import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class WakeUpSlap extends Move {
  constructor({ power = 70 } = {}) {
    super({
      id: 358,
      name: 'wake-up slap',
      type: FIGHTING,
      category: PHYSICAL,
      power: power,
      accuracy: 100,
      pp: 10,
      gen: 4,
      description: 'Throws a powerful spinning attack using the user\'s tail.',
    });
  }
}
