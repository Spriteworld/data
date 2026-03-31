import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class MatBlock extends Move {
  constructor() {
    super({
      id: 561,
      name: 'mat block',
      type: FIGHTING,
      category: STATUS,
      pp: 10,
      gen: 6,
      description: 'Attacks with a powerful trick-or-treat. Adds Ghost type to the foe.',
    });
  }
}
