import Move from '../Move.js';
import { STATUS } from '../../status.js';
import { primaryStatus } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS as CATEGORY_STATUS } from '../definitions.js';

export default class LovelyKiss extends Move {
  constructor() {
    super({
      id: 142,
      name: 'lovely kiss',
      type: NORMAL,
      category: CATEGORY_STATUS,
      accuracy: 75,
      pp: 10,
      gen: 1,
      description: 'Demands a kiss with a scary face, putting the foe to sleep.',
    });
    this.onEffect = primaryStatus(STATUS.SLEEP);
  }
}
