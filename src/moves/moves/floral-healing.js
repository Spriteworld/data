import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class FloralHealing extends Move {
  constructor() {
    super({
      id: 666,
      name: 'floral healing',
      type: FAIRY,
      category: STATUS,
      pp: 10,
      gen: 7,
    });
  }
}
