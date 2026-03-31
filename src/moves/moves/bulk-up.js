import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { stageChange } from '../effects/index.js';
import { FIGHTING } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class BulkUp extends Move {
  constructor() {
    super({
      id: 339,
      name: 'bulk up',
      type: FIGHTING,
      category: STATUS,
      pp: 20,
      gen: 3,
      description: 'Tenses the muscles to simultaneously raise the user\'s Attack and Defense.',
    });
    this.onEffect = stageChange([{ target: 'self', stat: STATS.ATTACK, delta: 1 }, { target: 'self', stat: STATS.DEFENSE, delta: 1 }]);
  }
}
