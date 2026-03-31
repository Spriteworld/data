import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class HeartSwap extends Move {
  constructor() {
    super({
      id: 391,
      name: 'heart swap',
      type: PSYCHIC,
      category: STATUS,
      pp: 10,
      gen: 4,
      description: 'Inflicts massive damage on the foe by flinging it into the ground.',
    });
  }
}
