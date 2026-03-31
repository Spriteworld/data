import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { stageChange } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Growth extends Move {
  constructor({ pp = 20 } = {}) {
    super({
      id: 74,
      name: 'growth',
      type: NORMAL,
      category: STATUS,
      pp: pp,
      gen: 1,
      description: 'Stimulates the user\'s cells, boosting Sp. Atk. In sunlight also boosts Sp. Def.',
    });
    this.onEffect = stageChange([{ target: 'self', stat: STATS.SPECIAL_ATTACK, delta: 1 }]);
  }
}
