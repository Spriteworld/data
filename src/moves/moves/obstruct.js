import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Obstruct extends Move {
  constructor() {
    super({
      id: 792,
      name: 'obstruct',
      type: DARK,
      category: STATUS,
      accuracy: 100,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful glacial lance.',
    });
  }
}
