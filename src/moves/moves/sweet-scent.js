import Move from '../Move.js';
import { stageChange } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class SweetScent extends Move {
  constructor() {
    super({
      id: 230,
      name: 'sweet scent',
      type: NORMAL,
      category: STATUS,
      accuracy: 100,
      pp: 20,
      gen: 2,
      description: 'Wafts a sweet scent to lower the foe\'s Evasiveness.',
    });
    this.onEffect = stageChange([{ target: 'foe', stat: 'EVASION', delta: -1 }]);
  }
}
