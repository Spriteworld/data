import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { ICE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class PowderSnow extends Move {
  constructor() {
    super({
      id: 181,
      name: 'powder snow',
      type: ICE,
      category: SPECIAL,
      power: 40,
      accuracy: 100,
      pp: 25,
      gen: 2,
      description: 'Attacks with a whirlwind of icy snow. May freeze the foe.',
    });
    this.onEffect = secondaryStatus(STATUS.FROZEN, 10);
  }
}
