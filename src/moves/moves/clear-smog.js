import Move from '../Move.js';
import { POISON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class ClearSmog extends Move {
  constructor() {
    super({
      id: 499,
      name: 'clear smog',
      type: POISON,
      category: SPECIAL,
      power: 50,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful techno blast.',
    });
  }
}
