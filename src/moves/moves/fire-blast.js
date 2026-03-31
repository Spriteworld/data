import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { FIRE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class FireBlast extends Move {
  constructor({ power = 110 } = {}) {
    super({
      id: 126,
      name: 'fire blast',
      type: FIRE,
      category: SPECIAL,
      power: power,
      accuracy: 85,
      pp: 5,
      gen: 1,
      description: 'Blasts the foe with an intense burst of fire. May inflict a burn.',
    });
    this.onEffect = secondaryStatus(STATUS.BURN, 10);
  }
}
