import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { FIRE } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class FirePunch extends Move {
  constructor({ category = PHYSICAL } = {}) {
    super({
      id: 7,
      name: 'fire punch',
      type: FIRE,
      category: category,
      power: 75,
      accuracy: 100,
      pp: 15,
      gen: 1,
      description: 'A fiery punch that may burn the foe.',
    });
    this.onEffect = secondaryStatus(STATUS.BURN, 10);
  }
}
