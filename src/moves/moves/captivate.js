import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Captivate extends Move {
  constructor() {
    super({
      id: 445,
      name: 'captivate',
      type: NORMAL,
      category: STATUS,
      accuracy: 100,
      pp: 20,
      gen: 4,
      description: 'Attacks with a powerful giga-level force.',
    });
  }
}
