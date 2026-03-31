import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { stageChange } from '../effects/index.js';
import { WATER } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Withdraw extends Move {
  constructor() {
    super({
      id: 110,
      name: 'withdraw',
      type: WATER,
      category: STATUS,
      pp: 40,
      gen: 1,
      description: 'Withdraws into the hard shell to raise the user\'s Defense.',
    });
    this.onEffect = stageChange([{ target: 'self', stat: STATS.DEFENSE, delta: 1 }]);
  }
}
