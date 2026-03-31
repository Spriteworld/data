import Move from '../Move.js';
import { POISON } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class CorrosiveGas extends Move {
  constructor() {
    super({
      id: 810,
      name: 'corrosive gas',
      type: POISON,
      category: STATUS,
      accuracy: 100,
      pp: 40,
      gen: 8,
      description: 'Attacks with a powerful shelter. Sharply raises Defense.',
    });
  }
}
