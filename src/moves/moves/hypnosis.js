import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { primaryStatus } from '../effects/index.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS as CATEGORY_STATUS } from '../definitions.js';

export default class Hypnosis extends Move {
  constructor() {
    super({
      id: 95,
      name: 'hypnosis',
      type: PSYCHIC,
      category: CATEGORY_STATUS,
      accuracy: 60,
      pp: 20,
      gen: 1,
      description: 'Uses a hypnotic suggestion to put the foe to sleep.',
    });
    this.onEffect = primaryStatus(STATUS.SLEEP);
  }
}
