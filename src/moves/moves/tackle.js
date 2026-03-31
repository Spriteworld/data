import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Tackle extends Move {
  constructor({ power = 40, accuracy = 100 } = {}) {
    super({
      id: 33,
      name: 'tackle',
      type: NORMAL,
      category: PHYSICAL,
      power: power,
      accuracy: accuracy,
      pp: 35,
      gen: 1,
      description: 'Charges the foe with a full-body tackle.',
    });
  }
}
