import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { primaryStatus } from '../effects/index.js';
import { POISON } from '../../types/definitions.js';
import { STATUS as CATEGORY_STATUS } from '../definitions.js';

export default class PoisonGas extends Move {
  constructor({ accuracy = 90 } = {}) {
    super({
      id: 139,
      name: 'poison gas',
      type: POISON,
      category: CATEGORY_STATUS,
      accuracy: accuracy,
      pp: 40,
      gen: 1,
      description: 'Sprays a toxic gas cloud that poisons the foe.',
    });
    this.onEffect = primaryStatus(STATUS.POISON);
  }
}
