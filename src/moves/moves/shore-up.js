import Move from '../Move.js';
import { GROUND } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class ShoreUp extends Move {
  constructor() {
    super({
      id: 659,
      name: 'shore up',
      type: GROUND,
      category: STATUS,
      pp: 10,
      gen: 7,
    });
  }
}
