import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { secondaryStatus } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class BodySlam extends Move {
  constructor() {
    super({
      id: 34,
      name: 'body slam',
      type: NORMAL,
      category: PHYSICAL,
      power: 85,
      accuracy: 100,
      pp: 15,
      gen: 1,
      description: 'A full-body slam that may cause paralysis.',
    });
    this.onEffect = secondaryStatus(STATUS.PARALYZE, 30);
  }
}
