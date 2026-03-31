import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { stageChange } from '../effects/index.js';
import { STEEL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class IronDefense extends Move {
  constructor() {
    super({
      id: 334,
      name: 'iron defense',
      type: STEEL,
      category: STATUS,
      pp: 15,
      gen: 3,
      description: 'Hardens the body\'s surface like iron to sharply raise the user\'s Defense.',
    });
    this.onEffect = stageChange([{ target: 'self', stat: STATS.DEFENSE, delta: 2 }]);
  }
}
