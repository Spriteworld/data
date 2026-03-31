import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Snarl extends Move {
  constructor() {
    super({
      id: 555,
      name: 'snarl',
      type: DARK,
      category: SPECIAL,
      power: 55,
      accuracy: 95,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful drain punch. Recovers HP.',
    });
  }
}
