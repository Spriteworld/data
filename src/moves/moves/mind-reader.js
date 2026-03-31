import Move from '../Move.js';
import { lockOn } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class MindReader extends Move {
  constructor({ accuracy = null } = {}) {
    super({
      id: 170,
      name: 'mind reader',
      type: NORMAL,
      category: STATUS,
      pp: 5,
      gen: 2,
      description: 'Reads the foe\'s mind to ensure the user\'s next attack hits.',
    });
    this.onEffect = lockOn();
  }
}
