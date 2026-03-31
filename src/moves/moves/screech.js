import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { stageChange } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Screech extends Move {
  constructor({ accuracy = 85 } = {}) {
    super({
      id: 103,
      name: 'screech',
      type: NORMAL,
      category: STATUS,
      accuracy: accuracy,
      pp: 40,
      gen: 1,
      description: 'Emits a screech to sharply lower the foe\'s Defense.',
    });
    this.onEffect = stageChange([{ target: 'foe', stat: STATS.DEFENSE, delta: -2 }]);
  }
}
