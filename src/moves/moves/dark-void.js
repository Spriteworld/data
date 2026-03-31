import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class DarkVoid extends Move {
  constructor({ accuracy = 50 } = {}) {
    super({
      id: 464,
      name: 'dark void',
      type: DARK,
      category: STATUS,
      accuracy: accuracy,
      pp: 10,
      gen: 4,
      description: 'Attacks with a powerful defensive stance.',
    });
  }
}
