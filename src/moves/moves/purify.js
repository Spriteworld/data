import Move from '../Move.js';
import { POISON } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Purify extends Move {
  constructor() {
    super({
      id: 685,
      name: 'purify',
      type: POISON,
      category: STATUS,
      pp: 20,
      gen: 7,
    });
  }
}
