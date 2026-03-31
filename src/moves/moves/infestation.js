import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Infestation extends Move {
  constructor() {
    super({
      id: 611,
      name: 'infestation',
      type: BUG,
      category: SPECIAL,
      power: 20,
      accuracy: 100,
      pp: 20,
      gen: 6,
    });
  }
}
