import Move from '../Move.js';
import { POISON } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class BanefulBunker extends Move {
  constructor() {
    super({
      id: 661,
      name: 'baneful bunker',
      type: POISON,
      category: STATUS,
      pp: 10,
      gen: 7,
    });
  }
}
