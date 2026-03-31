import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';

export default class MaxDarkness extends Move {
  constructor() {
    super({
      id: 772,
      name: 'max darkness',
      type: DARK,
      category: 'NONE',
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful rising voltage. Doubles power on Electric Terrain.',
    });
  }
}
