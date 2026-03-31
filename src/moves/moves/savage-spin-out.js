import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class SavageSpinOut extends Move {
  constructor() {
    super({
      id: 635,
      name: 'savage spin-out',
      type: BUG,
      category: SPECIAL,
      pp: 1,
      gen: 7,
    });
  }
}
