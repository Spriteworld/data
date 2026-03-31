import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { FIRE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class HeatWave extends Move {
  constructor({ power = 95 } = {}) {
    super({
      id: 257,
      name: 'heat wave',
      type: FIRE,
      category: SPECIAL,
      power: power,
      accuracy: 90,
      pp: 10,
      gen: 3,
      description: 'Breathes a stream of scorching fire. May inflict a burn.',
    });
    this.onEffect = secondaryStatus(STATUS.BURN, 10);
  }
}
