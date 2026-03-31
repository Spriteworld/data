import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { POISON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Smog extends Move {
  constructor({ power = 30, category = SPECIAL } = {}) {
    super({
      id: 123,
      name: 'smog',
      type: POISON,
      category: category,
      power: power,
      accuracy: 70,
      pp: 20,
      gen: 1,
      description: 'Blows a toxic gas cloud that may poison the foe.',
    });
    this.onEffect = secondaryStatus(STATUS.POISON, 40);
  }
}
