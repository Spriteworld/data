import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { confuseWithBoost } from '../effects/index.js';
import { DARK } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Flatter extends Move {
  constructor() {
    super({
      id: 260,
      name: 'flatter',
      type: DARK,
      category: STATUS,
      accuracy: 100,
      pp: 15,
      gen: 3,
      description: 'Flatters the foe to confuse it, but also raises its Sp. Atk.',
    });
    this.onEffect = confuseWithBoost([{ target: 'foe', stat: STATS.SPECIAL_ATTACK, delta: 1 }]);
  }
}
