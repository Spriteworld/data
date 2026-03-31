import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { primaryStatus } from '../effects/index.js';
import { ELECTRIC } from '../../types/definitions.js';
import { STATUS as CATEGORY_STATUS } from '../definitions.js';

export default class ThunderWave extends Move {
  constructor({ accuracy = 90 } = {}) {
    super({
      id: 86,
      name: 'thunder wave',
      type: ELECTRIC,
      category: CATEGORY_STATUS,
      accuracy: accuracy,
      pp: 20,
      gen: 1,
      description: 'A weak electric jolt that always paralyzes the foe.',
    });
    this.onEffect = primaryStatus(STATUS.PARALYZE);
  }
}
