import Move from '../Move.js';
import { DRAGON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class DragonPulse extends Move {
  constructor({ power = 85 } = {}) {
    super({
      id: 406,
      name: 'dragon pulse',
      type: DRAGON,
      category: SPECIAL,
      power: power,
      accuracy: 100,
      pp: 10,
      gen: 4,
      description: 'Attacks with poisonous pollen. May poison and lower Speed.',
    });
  }
}
