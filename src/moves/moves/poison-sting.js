import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { POISON } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class PoisonSting extends Move {
  constructor() {
    super({
      id: 40,
      name: 'poison sting',
      type: POISON,
      category: PHYSICAL,
      power: 15,
      accuracy: 100,
      pp: 35,
      gen: 1,
      description: 'Stabs with a toxic needle. May poison the foe.',
    });
    this.onEffect = secondaryStatus(STATUS.POISON, 30);
  }
}
