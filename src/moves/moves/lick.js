import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { GHOST } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Lick extends Move {
  constructor({ power = 30 } = {}) {
    super({
      id: 122,
      name: 'lick',
      type: GHOST,
      category: PHYSICAL,
      power: power,
      accuracy: 100,
      pp: 30,
      gen: 1,
      description: 'Licks with a long tongue to inflict damage. May paralyze the foe.',
    });
    this.onEffect = secondaryStatus(STATUS.PARALYZE, 30);
  }
}
