import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Judgment extends Move {
  constructor() {
    super({
      id: 449,
      name: 'judgment',
      type: NORMAL,
      category: SPECIAL,
      power: 100,
      accuracy: 100,
      pp: 10,
      gen: 4,
      description: 'Attacks with a powerful rock-type avalanche. Doubles power if the user was hit.',
    });
  }
}
