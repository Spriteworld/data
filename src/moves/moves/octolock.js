import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Octolock extends Move {
  constructor() {
    super({
      id: 753,
      name: 'octolock',
      type: FIGHTING,
      category: STATUS,
      accuracy: 100,
      pp: 15,
      gen: 8,
      description: 'Attacks with a powerful branch poke.',
    });
  }
}
