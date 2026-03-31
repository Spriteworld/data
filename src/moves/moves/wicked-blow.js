import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class WickedBlow extends Move {
  constructor() {
    super({
      id: 817,
      name: 'wicked blow',
      type: DARK,
      category: PHYSICAL,
      power: 80,
      accuracy: 100,
      pp: 5,
      gen: 8,
      description: 'Attacks with a powerful lunar blessing. Heals user and allies.',
    });
  }
}
