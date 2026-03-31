import Move from '../Move.js';
import { wish } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Wish extends Move {
  constructor() {
    super({
      id: 273,
      name: 'wish',
      type: NORMAL,
      category: STATUS,
      pp: 10,
      gen: 3,
      description: 'The user makes a wish that restores up to half of the recipient\'s HP next turn.',
    });
    this.onEffect = wish();
  }
}
