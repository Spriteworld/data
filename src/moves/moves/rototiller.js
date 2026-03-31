import Move from '../Move.js';
import { GROUND } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Rototiller extends Move {
  constructor() {
    super({
      id: 563,
      name: 'rototiller',
      type: GROUND,
      category: STATUS,
      pp: 10,
      gen: 6,
      description: 'Attacks with a powerful ion deluge.',
    });
  }
}
