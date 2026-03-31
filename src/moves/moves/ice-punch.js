import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { ICE } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class IcePunch extends Move {
  constructor({ category = PHYSICAL } = {}) {
    super({
      id: 8,
      name: 'ice punch',
      type: ICE,
      category: category,
      power: 75,
      accuracy: 100,
      pp: 15,
      gen: 1,
      description: 'An icy punch that may freeze the foe.',
    });
    this.onEffect = secondaryStatus(STATUS.FROZEN, 10);
  }
}
