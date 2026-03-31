import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class GuardSwap extends Move {
  constructor() {
    super({
      id: 385,
      name: 'guard swap',
      type: PSYCHIC,
      category: STATUS,
      pp: 10,
      gen: 4,
      description: 'Attacks using a powerful charge with a steel body.',
    });
  }
}
