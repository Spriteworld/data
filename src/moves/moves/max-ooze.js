import Move from '../Move.js';
import { POISON } from '../../types/definitions.js';

export default class MaxOoze extends Move {
  constructor() {
    super({
      id: 764,
      name: 'max ooze',
      type: POISON,
      category: 'NONE',
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful steel beam. Sacrifices HP.',
    });
  }
}
