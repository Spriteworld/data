import Move from '../Move.js';
import { lockOn } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class LockOn extends Move {
  constructor({ accuracy = null } = {}) {
    super({
      id: 199,
      name: 'lock-on',
      type: NORMAL,
      category: STATUS,
      pp: 5,
      gen: 2,
      description: 'Locks on to the foe to ensure the next attack hits without fail.',
    });
    this.onEffect = lockOn();
  }
}
