import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { ELECTRIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Thunder extends Move {
  constructor({ power = 110 } = {}) {
    super({
      id: 87,
      name: 'thunder',
      type: ELECTRIC,
      category: SPECIAL,
      power: power,
      accuracy: 70,
      pp: 10,
      gen: 1,
      description: 'A lightning bolt that may paralyze the foe. Never misses in rain.',
    });
    this.onEffect = secondaryStatus(STATUS.PARALYZE, 30);
  }
}
