import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class MuddyWater extends Move {
  constructor({ power = 90 } = {}) {
    super({
      id: 330,
      name: 'muddy water',
      type: WATER,
      category: SPECIAL,
      power: power,
      accuracy: 85,
      pp: 10,
      gen: 3,
      description: 'Attacks with dirty, muddy water. May lower the foe\'s accuracy.',
    });
  }
}
