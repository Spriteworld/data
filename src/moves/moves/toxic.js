import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { primaryStatus } from '../effects/index.js';
import { POISON } from '../../types/definitions.js';
import { STATUS as CATEGORY_STATUS } from '../definitions.js';

export default class Toxic extends Move {
  constructor({ accuracy = 90 } = {}) {
    super({
      id: 92,
      name: 'toxic',
      type: POISON,
      category: CATEGORY_STATUS,
      accuracy: accuracy,
      pp: 10,
      gen: 1,
      description: 'Badly poisons the foe with an ever-intensifying toxin.',
    });
    this.onEffect = primaryStatus(STATUS.TOXIC);
  }
}
