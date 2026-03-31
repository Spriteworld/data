import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { stageChange } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class ScaryFace extends Move {
  constructor({ accuracy = 100 } = {}) {
    super({
      id: 184,
      name: 'scary face',
      type: NORMAL,
      category: STATUS,
      accuracy: accuracy,
      pp: 10,
      gen: 2,
      description: 'Frightens the foe with a terrifying face to sharply lower its Speed.',
    });
    this.onEffect = stageChange([{ target: 'foe', stat: STATS.SPEED, delta: -2 }]);
  }
}
