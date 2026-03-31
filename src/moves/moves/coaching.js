import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Coaching extends Move {
  constructor() {
    super({
      id: 811,
      name: 'coaching',
      type: FIGHTING,
      category: STATUS,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful triple arrows. May flinch, lower Defense.',
    });
  }
}
