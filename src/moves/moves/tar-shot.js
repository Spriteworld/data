import Move from '../Move.js';
import { ROCK } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class TarShot extends Move {
  constructor() {
    super({
      id: 749,
      name: 'tar shot',
      type: ROCK,
      category: STATUS,
      accuracy: 100,
      pp: 15,
      gen: 8,
      description: 'Attacks with a powerful behemoth blade.',
    });
  }
}
