import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class WorrySeed extends Move {
  constructor() {
    super({
      id: 388,
      name: 'worry seed',
      type: GRASS,
      category: STATUS,
      accuracy: 100,
      pp: 10,
      gen: 4,
      description: 'Attacks with a fiery lunge that may raise the user\'s Speed.',
    });
  }
}
