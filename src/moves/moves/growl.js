import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { stageChange } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Growl extends Move {
  constructor() {
    super({
      id: 45,
      name: 'growl',
      type: NORMAL,
      category: STATUS,
      accuracy: 100,
      pp: 40,
      gen: 1,
      description: 'Growls in a cute manner to lower the foe\'s Attack stat.',
    });
    this.onEffect = stageChange([{ target: 'foe', stat: STATS.ATTACK, delta: -1 }]);
  }
}
