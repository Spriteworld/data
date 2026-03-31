import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { primaryStatus } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS as CATEGORY_STATUS } from '../definitions.js';

export default class Sing extends Move {
  constructor() {
    super({
      id: 47,
      name: 'sing',
      type: NORMAL,
      category: CATEGORY_STATUS,
      accuracy: 55,
      pp: 15,
      gen: 1,
      description: 'A soothing song lulls the foe into a deep sleep.',
    });
    this.onEffect = primaryStatus(STATUS.SLEEP);
  }
}
