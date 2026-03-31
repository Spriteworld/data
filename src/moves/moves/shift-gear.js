import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class ShiftGear extends Move {
  constructor() {
    super({
      id: 508,
      name: 'shift gear',
      type: STEEL,
      category: STATUS,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful thousand arrows. Grounds Flying-types.',
    });
  }
}
