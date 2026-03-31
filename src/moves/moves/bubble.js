import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { secondaryStageChange } from '../effects/index.js';
import { WATER } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Bubble extends Move {
  constructor({ power = 40 } = {}) {
    super({
      id: 145,
      name: 'bubble',
      type: WATER,
      category: SPECIAL,
      power: power,
      accuracy: 100,
      pp: 30,
      gen: 1,
      description: 'Attacks with a mass of bubbles that may lower the foe\'s Speed.',
    });
    this.onEffect = secondaryStageChange(10, [{ target: 'foe', stat: STATS.SPEED, delta: -1 }]);
  }
}
