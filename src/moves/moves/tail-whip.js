import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { stageChange } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class TailWhip extends Move {
  constructor() {
    super({
      id: 39,
      name: 'tail whip',
      type: NORMAL,
      category: STATUS,
      accuracy: 100,
      pp: 30,
      gen: 1,
      description: 'Wags the tail cutely to lower the foe\'s Defense stat.',
    });
    this.onEffect = stageChange([{ target: 'foe', stat: STATS.DEFENSE, delta: -1 }]);
  }
}
