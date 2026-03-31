import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Discharge extends Move {
  constructor() {
    super({
      id: 435,
      name: 'discharge',
      type: ELECTRIC,
      category: SPECIAL,
      power: 80,
      accuracy: 100,
      pp: 15,
      gen: 4,
      description: 'Attacks with a powerful poisonous bomb. May badly poison the foe.',
    });
  }
}
