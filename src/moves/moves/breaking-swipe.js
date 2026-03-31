import Move from '../Move.js';
import { DRAGON } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class BreakingSwipe extends Move {
  constructor() {
    super({
      id: 784,
      name: 'breaking swipe',
      type: DRAGON,
      category: PHYSICAL,
      power: 60,
      accuracy: 100,
      pp: 15,
      gen: 8,
      description: 'Attacks with a powerful jungle healing. Heals user and allies.',
    });
  }
}
