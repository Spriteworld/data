import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class FoulPlay extends Move {
  constructor() {
    super({
      id: 492,
      name: 'foul play',
      type: DARK,
      category: PHYSICAL,
      power: 95,
      accuracy: 100,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful glaciate. Lowers the foe\'s Speed.',
    });
  }
}
