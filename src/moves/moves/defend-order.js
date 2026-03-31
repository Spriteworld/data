import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class DefendOrder extends Move {
  constructor() {
    super({
      id: 455,
      name: 'defend order',
      type: BUG,
      category: STATUS,
      pp: 10,
      gen: 4,
      description: 'Attacks with powerful vines that wrap around the foe.',
    });
  }
}
