import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Glare extends Move {
  constructor({ accuracy = 100 } = {}) {
    super({
      id: 137,
      name: 'glare',
      type: NORMAL,
      category: STATUS,
      accuracy: accuracy,
      pp: 30,
      gen: 1,
      description: 'Fixes the foe with an intimidating glare to paralyze it.',
    });
  }
}
