import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { stageChange } from '../effects/index.js';
import { DRAGON } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class DragonDance extends Move {
  constructor() {
    super({
      id: 349,
      name: 'dragon dance',
      type: DRAGON,
      category: STATUS,
      pp: 20,
      gen: 3,
      description: 'Performs a mystical, powerful dance to raise the user\'s Attack and Speed.',
    });
    this.onEffect = stageChange([{ target: 'self', stat: STATS.ATTACK, delta: 1 }, { target: 'self', stat: STATS.SPEED, delta: 1 }]);
  }
}
