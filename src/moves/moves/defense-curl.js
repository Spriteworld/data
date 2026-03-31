import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { stageChange } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class DefenseCurl extends Move {
  constructor() {
    super({
      id: 111,
      name: 'defense curl',
      type: NORMAL,
      category: STATUS,
      pp: 40,
      gen: 1,
      description: 'Curls the body to conceal weak spots and raise Defense.',
    });
    this.onEffect = stageChange([{ target: 'self', stat: STATS.DEFENSE, delta: 1 }]);
  }
}
