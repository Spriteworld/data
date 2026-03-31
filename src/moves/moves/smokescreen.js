import Move from '../Move.js';
import { stageChange } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Smokescreen extends Move {
  constructor() {
    super({
      id: 108,
      name: 'smokescreen',
      type: NORMAL,
      category: STATUS,
      accuracy: 100,
      pp: 20,
      gen: 1,
      description: 'Emits smoke to lower the foe\'s accuracy.',
    });
    this.onEffect = stageChange([{ target: 'foe', stat: 'ACCURACY', delta: -1 }]);
  }
}
