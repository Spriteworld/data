import Move from '../Move.js';
import { POISON } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class ToxicThread extends Move {
  constructor() {
    super({
      id: 672,
      name: 'toxic thread',
      type: POISON,
      category: STATUS,
      accuracy: 100,
      pp: 20,
      gen: 7,
    });
  }
}
