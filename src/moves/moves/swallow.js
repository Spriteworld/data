import Move from '../Move.js';
import { swallow } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Swallow extends Move {
  constructor() {
    super({
      id: 256,
      name: 'swallow',
      type: NORMAL,
      category: STATUS,
      pp: 10,
      gen: 3,
      description: 'Swallows power stored by Stockpile. The more stored, the more HP is restored.',
    });
    this.onEffect = swallow();
  }
}
