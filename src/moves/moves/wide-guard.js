import Move from '../Move.js';
import { ROCK } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class WideGuard extends Move {
  constructor() {
    super({
      id: 469,
      name: 'wide guard',
      type: ROCK,
      category: STATUS,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful vortex of sand.',
    });
  }
}
