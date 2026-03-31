import Move from '../Move.js';
import { POISON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class SludgeWave extends Move {
  constructor() {
    super({
      id: 482,
      name: 'sludge wave',
      type: POISON,
      category: SPECIAL,
      power: 95,
      accuracy: 100,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful power whip.',
    });
  }
}
