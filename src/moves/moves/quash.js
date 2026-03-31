import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Quash extends Move {
  constructor() {
    super({
      id: 511,
      name: 'quash',
      type: DARK,
      category: STATUS,
      accuracy: 100,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful trop kick. Lowers the foe\'s Attack.',
    });
  }
}
