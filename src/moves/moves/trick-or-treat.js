import Move from '../Move.js';
import { GHOST } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class TrickOrTreat extends Move {
  constructor() {
    super({
      id: 567,
      name: 'trick-or-treat',
      type: GHOST,
      category: STATUS,
      accuracy: 100,
      pp: 20,
      gen: 6,
      description: 'Attacks with a powerful freeze-dry. Super effective on Water.',
    });
  }
}
