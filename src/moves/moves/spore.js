import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { primaryStatus } from '../effects/index.js';
import { GRASS } from '../../types/definitions.js';
import { STATUS as CATEGORY_STATUS } from '../definitions.js';

export default class Spore extends Move {
  constructor() {
    super({
      id: 147,
      name: 'spore',
      type: GRASS,
      category: CATEGORY_STATUS,
      accuracy: 100,
      pp: 15,
      gen: 1,
      description: 'Scatters a cloud of sleep-inducing spores to put the foe to sleep.',
    });
    this.onEffect = primaryStatus(STATUS.SLEEP);
  }
}
