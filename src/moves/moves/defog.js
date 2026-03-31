import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Defog extends Move {
  constructor() {
    super({
      id: 432,
      name: 'defog',
      type: FLYING,
      category: STATUS,
      pp: 15,
      gen: 4,
      description: 'Attacks with a powerful spinning slam.',
    });
  }
}
