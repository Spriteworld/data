import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Teatime extends Move {
  constructor() {
    super({
      id: 752,
      name: 'teatime',
      type: NORMAL,
      category: STATUS,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful breaking swipe. Lowers Attack of all hit.',
    });
  }
}
