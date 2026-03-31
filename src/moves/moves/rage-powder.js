import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class RagePowder extends Move {
  constructor() {
    super({
      id: 476,
      name: 'rage powder',
      type: BUG,
      category: STATUS,
      pp: 20,
      gen: 5,
      description: 'Attacks with a powerful overheat variant.',
    });
  }
}
