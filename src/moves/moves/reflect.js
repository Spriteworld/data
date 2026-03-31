import Move from '../Move.js';
import { reflect } from '../effects/index.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Reflect extends Move {
  constructor() {
    super({
      id: 115,
      name: 'reflect',
      type: PSYCHIC,
      category: STATUS,
      pp: 20,
      gen: 1,
      description: 'Creates a reflective wall for 5 turns that halves Physical damage taken.',
    });
    this.onEffect = reflect();
  }
}
