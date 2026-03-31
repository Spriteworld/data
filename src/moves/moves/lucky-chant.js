import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class LuckyChant extends Move {
  constructor() {
    super({
      id: 381,
      name: 'lucky chant',
      type: NORMAL,
      category: STATUS,
      pp: 30,
      gen: 4,
      description: 'An attack that deals more damage the more the foe tries to avoid it.',
    });
  }
}
