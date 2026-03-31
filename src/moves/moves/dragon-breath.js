import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { DRAGON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class DragonBreath extends Move {
  constructor() {
    super({
      id: 225,
      name: 'dragon breath',
      type: DRAGON,
      category: SPECIAL,
      power: 60,
      accuracy: 100,
      pp: 20,
      gen: 2,
      description: 'Attacks with a gust of breath. May paralyze the foe.',
    });
    this.onEffect = secondaryStatus(STATUS.PARALYZE, 30);
  }
}
