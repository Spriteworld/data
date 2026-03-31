import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Assist extends Move {
  constructor() {
    super({
      id: 274,
      name: 'assist',
      type: NORMAL,
      category: STATUS,
      pp: 20,
      gen: 3,
      description: 'Randomly calls upon and uses one of the moves known by the user\'s party.',
    });
  }
}
