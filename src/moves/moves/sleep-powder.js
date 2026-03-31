import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { primaryStatus } from '../effects/index.js';
import { GRASS } from '../../types/definitions.js';
import { STATUS as CATEGORY_STATUS } from '../definitions.js';

export default class SleepPowder extends Move {
  constructor() {
    super({
      id: 79,
      name: 'sleep powder',
      type: GRASS,
      category: CATEGORY_STATUS,
      accuracy: 75,
      pp: 15,
      gen: 1,
      description: 'Scatters a sleep-inducing powder to put the foe to sleep.',
    });
    this.onEffect = primaryStatus(STATUS.SLEEP);
  }
}
