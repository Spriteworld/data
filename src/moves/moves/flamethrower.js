import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { FIRE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Flamethrower extends Move {
  constructor({ power = 90 } = {}) {
    super({
      id: 53,
      name: 'flamethrower',
      type: FIRE,
      category: SPECIAL,
      power: power,
      accuracy: 100,
      pp: 15,
      gen: 1,
      description: 'Shoots a stream of intense fire. May inflict a burn.',
    });
    this.onEffect = secondaryStatus(STATUS.BURN, 10);
  }
}
