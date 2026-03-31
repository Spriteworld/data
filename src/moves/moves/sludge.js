import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { POISON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Sludge extends Move {
  constructor({ category = SPECIAL } = {}) {
    super({
      id: 124,
      name: 'sludge',
      type: POISON,
      category: category,
      power: 65,
      accuracy: 100,
      pp: 20,
      gen: 1,
      description: 'Hurls filthy sludge at the foe. May poison the foe.',
    });
    this.onEffect = secondaryStatus(STATUS.POISON, 30);
  }
}
