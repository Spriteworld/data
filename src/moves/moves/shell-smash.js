import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class ShellSmash extends Move {
  constructor() {
    super({
      id: 504,
      name: 'shell smash',
      type: NORMAL,
      category: STATUS,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful hyperspace hole.',
    });
  }
}
