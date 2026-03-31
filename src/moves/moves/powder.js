import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Powder extends Move {
  constructor() {
    super({
      id: 600,
      name: 'powder',
      type: BUG,
      category: STATUS,
      accuracy: 100,
      pp: 20,
      gen: 6,
      description: 'Attacks with a powerful celebrate.',
    });
  }
}
