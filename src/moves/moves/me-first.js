import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class MeFirst extends Move {
  constructor() {
    super({
      id: 382,
      name: 'me first',
      type: NORMAL,
      category: STATUS,
      pp: 20,
      gen: 4,
      description: 'An attack that combines the user\'s moves.',
    });
  }
}
