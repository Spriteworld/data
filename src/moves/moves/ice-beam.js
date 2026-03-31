import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { ICE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class IceBeam extends Move {
  constructor({ power = 90 } = {}) {
    super({
      id: 58,
      name: 'ice beam',
      type: ICE,
      category: SPECIAL,
      power: power,
      accuracy: 100,
      pp: 10,
      gen: 1,
      description: 'Fires a freezing-cold beam of energy. May freeze the foe.',
    });
    this.onEffect = secondaryStatus(STATUS.FROZEN, 10);
  }
}
