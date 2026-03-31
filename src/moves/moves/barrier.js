import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { stageChange } from '../effects/index.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Barrier extends Move {
  constructor({ pp = 20 } = {}) {
    super({
      id: 112,
      name: 'barrier',
      type: PSYCHIC,
      category: STATUS,
      pp: pp,
      gen: 1,
      description: 'Creates a barrier to sharply raise the user\'s Defense.',
    });
    this.onEffect = stageChange([{ target: 'self', stat: STATS.DEFENSE, delta: 2 }]);
  }
}
