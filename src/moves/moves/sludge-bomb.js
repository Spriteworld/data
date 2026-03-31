import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { POISON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class SludgeBomb extends Move {
  constructor({ category = SPECIAL } = {}) {
    super({
      id: 188,
      name: 'sludge bomb',
      type: POISON,
      category: category,
      power: 90,
      accuracy: 100,
      pp: 10,
      gen: 2,
      description: 'Hurls grimy sludge at the foe. May poison the foe.',
    });
    this.onEffect = secondaryStatus(STATUS.POISON, 30);
  }
}
