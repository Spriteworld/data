import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class StruggleBug extends Move {
  constructor({ power = 50 } = {}) {
    super({
      id: 522,
      name: 'struggle bug',
      type: BUG,
      category: SPECIAL,
      power: power,
      accuracy: 100,
      pp: 20,
      gen: 5,
      description: 'Attacks with a powerful circle throw. Forces the foe to switch.',
    });
  }
}
