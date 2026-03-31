import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class PowerSwap extends Move {
  constructor() {
    super({
      id: 384,
      name: 'power swap',
      type: PSYCHIC,
      category: STATUS,
      pp: 10,
      gen: 4,
      description: 'Attacks with a burst of electricity. Never misses.',
    });
  }
}
