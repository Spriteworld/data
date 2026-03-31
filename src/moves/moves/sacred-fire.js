import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { FIRE } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SacredFire extends Move {
  constructor({ category = PHYSICAL } = {}) {
    super({
      id: 221,
      name: 'sacred fire',
      type: FIRE,
      category: category,
      power: 100,
      accuracy: 95,
      pp: 5,
      gen: 2,
      description: 'Engulfs the foe in a mystic fire. May inflict a burn.',
    });
    this.onEffect = secondaryStatus(STATUS.BURN, 50);
  }
}
