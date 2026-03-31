import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class HealOrder extends Move {
  constructor() {
    super({
      id: 456,
      name: 'heal order',
      type: BUG,
      category: STATUS,
      pp: 10,
      gen: 4,
      description: 'Attacks with a powerful healing pulse.',
    });
  }
}
