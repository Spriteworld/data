import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { FIRE } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class FlameWheel extends Move {
  constructor({ category = PHYSICAL } = {}) {
    super({
      id: 172,
      name: 'flame wheel',
      type: FIRE,
      category: category,
      power: 60,
      accuracy: 100,
      pp: 25,
      gen: 2,
      description: 'A charge attack wrapped in fire. May inflict a burn.',
    });
    this.onEffect = secondaryStatus(STATUS.BURN, 10);
  }
}
