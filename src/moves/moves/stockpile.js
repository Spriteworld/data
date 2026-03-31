import Move from '../Move.js';
import { stockpile } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Stockpile extends Move {
  constructor() {
    super({
      id: 254,
      name: 'stockpile',
      type: NORMAL,
      category: STATUS,
      pp: 20,
      gen: 3,
      description: 'Stockpiles power up to 3 times for use with Spit Up or Swallow.',
    });
    this.onEffect = stockpile();
  }
}
