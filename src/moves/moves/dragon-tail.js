import Move from '../Move.js';
import { DRAGON } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class DragonTail extends Move {
  constructor() {
    super({
      id: 525,
      name: 'dragon tail',
      type: DRAGON,
      category: PHYSICAL,
      power: 60,
      accuracy: 90,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful after you.',
    });
  }
}
