import Move from '../Move.js';
import { stageChange } from '../effects/index.js';
import { GROUND } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class SandAttack extends Move {
  constructor({ type = GROUND } = {}) {
    super({
      id: 28,
      name: 'sand attack',
      type: type,
      category: STATUS,
      accuracy: 100,
      pp: 15,
      gen: 1,
      description: 'Reduces the foe\'s accuracy by flinging sand in its face.',
    });
    this.onEffect = stageChange([{ target: 'foe', stat: 'ACCURACY', delta: -1 }]);
  }
}
