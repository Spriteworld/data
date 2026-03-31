import Move from '../Move.js';
import { stageChange } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Flash extends Move {
  constructor({ accuracy = 100 } = {}) {
    super({
      id: 148,
      name: 'flash',
      type: NORMAL,
      category: STATUS,
      accuracy: accuracy,
      pp: 20,
      gen: 1,
      description: 'Blinds the foe with an intense flash of light to lower its accuracy.',
    });
    this.onEffect = stageChange([{ target: 'foe', stat: 'ACCURACY', delta: -1 }]);
  }
}
