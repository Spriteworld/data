import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { ELECTRIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class ZapCannon extends Move {
  constructor({ power = 120 } = {}) {
    super({
      id: 192,
      name: 'zap cannon',
      type: ELECTRIC,
      category: SPECIAL,
      power: power,
      accuracy: 50,
      pp: 5,
      gen: 2,
      description: 'Fires an electric cannonball. Always paralyzes the foe if it hits.',
    });
    this.onEffect = secondaryStatus(STATUS.PARALYZE, 100);
  }
}
