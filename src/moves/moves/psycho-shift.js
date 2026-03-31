import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class PsychoShift extends Move {
  constructor({ accuracy = 100 } = {}) {
    super({
      id: 375,
      name: 'psycho shift',
      type: PSYCHIC,
      category: STATUS,
      accuracy: accuracy,
      pp: 10,
      gen: 4,
      description: 'Attacks with blades of compressed air. May flinch.',
    });
  }
}
