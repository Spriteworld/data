import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class GearUp extends Move {
  constructor() {
    super({
      id: 674,
      name: 'gear up',
      type: STEEL,
      category: STATUS,
      pp: 20,
      gen: 7,
    });
  }
}
