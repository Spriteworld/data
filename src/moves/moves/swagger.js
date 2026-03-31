import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { confuseWithBoost } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Swagger extends Move {
  constructor({ accuracy = 85 } = {}) {
    super({
      id: 207,
      name: 'swagger',
      type: NORMAL,
      category: STATUS,
      accuracy: accuracy,
      pp: 15,
      gen: 2,
      description: 'Angers the foe to confuse it, but also raises its Attack.',
    });
    this.onEffect = confuseWithBoost([{ target: 'foe', stat: STATS.ATTACK, delta: 2 }]);
  }
}
