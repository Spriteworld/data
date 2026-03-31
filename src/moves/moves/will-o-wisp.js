import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { primaryStatus } from '../effects/index.js';
import { FIRE } from '../../types/definitions.js';
import { STATUS as CATEGORY_STATUS } from '../definitions.js';

export default class WillOWisp extends Move {
  constructor({ accuracy = 85 } = {}) {
    super({
      id: 261,
      name: 'will-o-wisp',
      type: FIRE,
      category: CATEGORY_STATUS,
      accuracy: accuracy,
      pp: 15,
      gen: 3,
      description: 'Shoots an eerie ball of flame that always inflicts a burn.',
    });
    this.onEffect = primaryStatus(STATUS.BURN);
  }
}
