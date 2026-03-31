import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { ICE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Blizzard extends Move {
  constructor({ power = 110, accuracy = 70 } = {}) {
    super({
      id: 59,
      name: 'blizzard',
      type: ICE,
      category: SPECIAL,
      power: power,
      accuracy: accuracy,
      pp: 5,
      gen: 1,
      description: 'A howling blizzard slams the foe. May freeze the foe.',
    });
    this.onEffect = secondaryStatus(STATUS.FROZEN, 10);
  }
}
