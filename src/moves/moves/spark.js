import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { ELECTRIC } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Spark extends Move {
  constructor({ category = PHYSICAL } = {}) {
    super({
      id: 209,
      name: 'spark',
      type: ELECTRIC,
      category: category,
      power: 65,
      accuracy: 100,
      pp: 20,
      gen: 2,
      description: 'An electrified tackle that may paralyze the foe.',
    });
    this.onEffect = secondaryStatus(STATUS.PARALYZE, 30);
  }
}
