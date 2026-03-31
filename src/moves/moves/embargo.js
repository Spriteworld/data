import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Embargo extends Move {
  constructor() {
    super({
      id: 373,
      name: 'embargo',
      type: DARK,
      category: STATUS,
      accuracy: 100,
      pp: 15,
      gen: 4,
      description: 'The user spits out a sticky blob that lowers the foe\'s Speed.',
    });
  }
}
