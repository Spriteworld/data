import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { FIRE } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class BlazeKick extends Move {
  constructor({ category = PHYSICAL } = {}) {
    super({
      id: 299,
      name: 'blaze kick',
      type: FIRE,
      category: category,
      power: 85,
      accuracy: 90,
      pp: 10,
      gen: 3,
      description: 'Strikes with a fiery roundhouse kick. High critical-hit ratio. May inflict a burn.',
    });
    this.onEffect = secondaryStatus(STATUS.BURN, 10);
  }
}
