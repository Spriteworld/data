import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { BUG } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Twineedle extends Move {
  constructor() {
    super({
      id: 41,
      name: 'twineedle',
      type: BUG,
      category: PHYSICAL,
      power: 25,
      accuracy: 100,
      pp: 20,
      gen: 1,
      multiHit: {"minHits":2,"maxHits":2},
      description: 'Stings the foe twice with poisonous needles. May poison.',
    });
    this.onEffect = secondaryStatus(STATUS.POISON, 20);
  }
}
