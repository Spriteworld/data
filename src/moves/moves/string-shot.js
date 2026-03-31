import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { stageChange } from '../effects/index.js';
import { BUG } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class StringShot extends Move {
  constructor() {
    super({
      id: 81,
      name: 'string shot',
      type: BUG,
      category: STATUS,
      accuracy: 95,
      pp: 40,
      gen: 1,
      description: 'Sprays thread to sharply lower the foe\'s Speed.',
    });
    this.onEffect = stageChange([{ target: 'foe', stat: STATS.SPEED, delta: -1 }]);
  }
}
