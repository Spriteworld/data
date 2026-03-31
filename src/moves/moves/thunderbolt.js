import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { ELECTRIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Thunderbolt extends Move {
  constructor({ power = 90 } = {}) {
    super({
      id: 85,
      name: 'thunderbolt',
      type: ELECTRIC,
      category: SPECIAL,
      power: power,
      accuracy: 100,
      pp: 15,
      gen: 1,
      description: 'Fires a strong electric bolt. May paralyze the foe.',
    });
    this.onEffect = secondaryStatus(STATUS.PARALYZE, 10);
  }
}
