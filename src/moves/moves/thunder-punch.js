import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { ELECTRIC } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class ThunderPunch extends Move {
  constructor({ category = PHYSICAL } = {}) {
    super({
      id: 9,
      name: 'thunder punch',
      type: ELECTRIC,
      category: category,
      power: 75,
      accuracy: 100,
      pp: 15,
      gen: 1,
      description: 'An electric punch that may paralyze the foe.',
    });
    this.onEffect = secondaryStatus(STATUS.PARALYZE, 10);
  }
}
